function surprise() {
  const messages = [
    "🚀 Keep pushing forward!",
    "🔥 You’ve got this!",
    "🎉 Success is coming your way!",
    "💡 Innovation starts here!",
    "🤖 AI + Human = Superpower!"
  ];

  const random = messages[Math.floor(Math.random() * messages.length)];
  document.getElementById("output").textContent = random;
}
