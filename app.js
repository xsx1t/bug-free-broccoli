var myApp = angular.module('myApp', ['youtube-embed']);

myApp.controller('MyCtrl', function($scope) {
  // Set the video ID
  $scope.theBestVideo = 'sMKoNBRZM1M';

  // Optional: Loop video when it ends
  $scope.$on('youtube.player.ended', function() {
    $scope.player.playVideo();
  });
});   
