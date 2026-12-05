app.controller("ParadaControlador", function ($scope, $rootScope, ParadaServicio) {
    $scope.paradas = [];
    $scope.mostrarForm = false;
    $scope.formParada = {};

    $scope.cargarParadas = () => {
        ParadaServicio.listarRuta($scope.rutaSeleccionada.id).then(
            (data) => {
                
                $scope.paradas = data.map(paradaJson => new Parada(paradaJson))
                    .sort((a, b) => a.orden - b.orden);
                
                $rootScope.$broadcast("paradas:actualizadas", $scope.paradas);
            }
        );
    };

    $scope.nuevaParada = () => {
        const siguiente = $scope.paradas.length
            ? Math.max(...$scope.paradas.map(p => p.orden)) + 1
            : 1;
        $scope.formParada = {id: 0, orden: siguiente, nombre: "", latitud: null,
            longitud: null, tiempo: null, descripcion: ""};
        $scope.mostrarForm = true;
    };

    $scope.editarParada = (parada) => {
        $scope.formParada = angular.copy(parada);
        $scope.mostrarForm = true;
    };

    $scope.cancelar = () => {
        $scope.formParada = {};
        $scope.mostrarForm = false;
    };

    $scope.guardarParada = () => {
        const parada = new Parada($scope.formParada);
        parada.ruta = $scope.rutaSeleccionada;

        const operacion = parada.id
            ? ParadaServicio.modificar(parada)
            : ParadaServicio.agregar(parada);

        operacion.then(
            (guardada) => {
                if (!guardada) {
                    alert("No se pudo guardar la parada");
                    return;
                }
                $scope.cancelar();
                $scope.cargarParadas();
            },
            () => alert("No se pudo guardar la parada (¿ya existe una parada con ese nombre en la ruta?)")
        );
    };

    $scope.eliminarParada = (parada) => {
        if (confirm("¿Deseas eliminar la parada '" + parada.nombre + "'?")) {
            ParadaServicio.eliminar(parada.id).then((respuesta) => {
                if (respuesta) {
                    $scope.cargarParadas();
                } else {
                    alert("No se pudo eliminar la parada");
                }
            });
        }
    };

    $scope.cargarParadas();
});
