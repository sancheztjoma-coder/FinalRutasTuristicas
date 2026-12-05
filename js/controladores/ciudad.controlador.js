app.controller("CiudadControlador", function ($scope, CiudadServicio) {
    $scope.ciudades = [];

    $scope.inicializar = () => {
        CiudadServicio.listar().then(
            (data) => {
                $scope.ciudades = data.map(ciudadJson => new Ciudad(ciudadJson));
            }
        );
    };

    $scope.inicializar();
});
