app.controller("RutaControlador", function ($scope, RutaServicio, TipoServicio) {
    $scope.rutas = [];
    $scope.tipos = [];
    $scope.mostrarForm = false;
    $scope.formRuta = {};

    $scope.inicializar = () => {
        TipoServicio.listar().then(
            (data) => {
                $scope.tipos = data.map(tipoJson => new Tipo(tipoJson));
            }
        );
    };

    $scope.cargarRutas = () => {
        if (!$scope.ciudadSeleccionada) {
            $scope.rutas = [];
            return;
        }
        RutaServicio.listarCiudad($scope.ciudadSeleccionada.id).then(
            (data) => {
                $scope.rutas = data.map(rutaJson => new Ruta(rutaJson))
                    .sort((a, b) => a.nombre.localeCompare(b.nombre));
            }
        );
    };

    $scope.nuevaRuta = () => {
        $scope.formRuta = {id: 0, nombre: "", idTipo: null, descripcion: ""};
        $scope.mostrarForm = true;
    };

    $scope.editarRuta = (ruta, evento) => {
        evento.stopPropagation();
        $scope.formRuta = {
            id: ruta.id,
            nombre: ruta.nombre,
            idTipo: ruta.tipo ? ruta.tipo.id : null,
            descripcion: ruta.descripcion
        };
        $scope.mostrarForm = true;
    };

    $scope.cancelar = () => {
        $scope.formRuta = {};
        $scope.mostrarForm = false;
    };

    $scope.guardarRuta = () => {
        const ruta = new Ruta({
            id: $scope.formRuta.id,
            nombre: $scope.formRuta.nombre,
            descripcion: $scope.formRuta.descripcion,
            tipo: $scope.tipos.find(t => t.id === $scope.formRuta.idTipo),
            ciudad: $scope.ciudadSeleccionada
        });

        const operacion = ruta.id
            ? RutaServicio.modificar(ruta)
            : RutaServicio.agregar(ruta);

        operacion.then(
            (guardada) => {
                if (!guardada) {
                    alert("No se pudo guardar la ruta");
                    return;
                }
                // Si se editó la ruta seleccionada, se refresca la selección
                if ($scope.rutaSeleccionada && $scope.rutaSeleccionada.id === guardada.id) {
                    $scope.seleccionarRuta(new Ruta(guardada));
                }
                $scope.cancelar();
                $scope.cargarRutas();
            },
            () => alert("No se pudo guardar la ruta (¿ya existe una ruta con ese nombre en la ciudad?)")
        );
    };

    $scope.eliminarRuta = (ruta, evento) => {
        evento.stopPropagation();
        if (confirm("¿Deseas eliminar la ruta '" + ruta.nombre + "'?")) {
            RutaServicio.eliminar(ruta.id).then((respuesta) => {
                if (respuesta) {
                    if ($scope.rutaSeleccionada && $scope.rutaSeleccionada.id === ruta.id) {
                        $scope.seleccionarRuta(null);
                    }
                    $scope.cargarRutas();
                } else {
                    alert("No se pudo eliminar la ruta (elimina primero sus paradas)");
                }
            });
        }
    };

    // Al cambiar de ciudad se recargan sus rutas
    $scope.$watch('ciudadSeleccionada', () => {
        $scope.cancelar();
        $scope.cargarRutas();
    });

    $scope.inicializar();
});
