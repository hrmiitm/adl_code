globalThis.score = 40;

const player = {
  score: 60,
  getScore: function () {
    console.log(this.score);

    function evaluate() {
      console.log(this.score);

      var score = 80;

      function adjust() {
        console.log(score);
      }
      return adjust;
    }

    return evaluate();
  },
};

const result = player.getScore();
result();