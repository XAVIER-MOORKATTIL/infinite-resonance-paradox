// nullTrickster.js
class NullTrickster {
  constructor() {
    this.deceptionActive = true;
  }

  executeTerminalTrick(res) {
    console.log("[NULL_TRICKSTER]: Intercepting socket connection...");
    console.log("[NULL_TRICKSTER]: Severing payload delivery to trick PowerShell stdout...");

    // Send HTTP 204 No Content to stifle any payload output in terminal
    res.status(204).end();
  }
}

module.exports = NullTrickster;