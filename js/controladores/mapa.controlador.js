app.controller("MapaControlador", function ($scope, $timeout, MapaServicio) {
    MapaServicio.iniciar("mapa");

    
    $scope.$watchGroup(['ciudadSeleccionada', 'rutaSeleccionada'], () => {
        
        $timeout(() => {
            MapaServicio.refrescar();
            if (!$scope.rutaSeleccionada) {
                MapaServicio.mostrarCiudad($scope.ciudadSeleccionada);
            }
        });
    });

    
    $scope.$on("paradas:actualizadas", (evento, paradas) => {
        $timeout(() => {
            MapaServicio.refrescar();
            MapaServicio.mostrarParadas(paradas, $scope.ciudadSeleccionada);
        });
    });
});
