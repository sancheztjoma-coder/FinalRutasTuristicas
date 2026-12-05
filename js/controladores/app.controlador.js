// Controlador raíz: guarda la selección compartida por los demás controladores
app.controller("RutasTuristicasControlador", function ($scope) {
    $scope.ciudadSeleccionada = null;
    $scope.rutaSeleccionada = null;

    $scope.seleccionarCiudad = (ciudad) => {
        $scope.ciudadSeleccionada = ciudad;
        $scope.rutaSeleccionada = null;
    };

    $scope.seleccionarRuta = (ruta) => {
        $scope.rutaSeleccionada = ruta;
    };
});
