/* global TrelloPowerUp */

console.log("--- SCRIPT STARTED ---");

// Инициализация
TrelloPowerUp.initialize({
  "card-buttons": function (t, options) {
    return [
      {
        // Используем тот же прозрачный пиксель, чтобы не грузить файлы
        icon: "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7",
        text: "IT WORKS",
        callback: function (t) {
          return t.popup({
            title: "Success",
            items: [
              {
                text: "Script is running!",
                callback: function (t) {
                  return t.closePopup();
                },
              },
            ],
          });
        },
      },
    ];
  },
});
