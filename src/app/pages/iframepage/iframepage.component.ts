import { Component, OnInit, AfterViewInit, ViewChild } from '@angular/core';
import { ActivatedRoute } from '@angular/router';
import { Chess } from 'chess.js';

@Component({
  selector: 'app-iframepage',
  templateUrl: './iframepage.component.html',
  styleUrls: ['./iframepage.component.scss'],
})
export class IframepageComponent implements OnInit, AfterViewInit {
  @ViewChild('board') board: any;
  isPlayerTwo = false;
  gameOver = false;
  winnerMessage = '';
  isDisabled = false;
  boardReady = false;
  chessEngine = new Chess();

  constructor(private route: ActivatedRoute) {}

  ngOnInit(): void {
    const player = this.route.snapshot.queryParamMap.get('player');
    this.isPlayerTwo = player === '2';

    this.boardReady = true;

    window.addEventListener('message', this.receiveMove.bind(this));
  }

  ngAfterViewInit(): void {
    const savedFen = localStorage.getItem('savedFen');
    if (savedFen) {
      this.board.setFEN(savedFen);
    }

    this.board.moveChange.subscribe(() => {
      const fen = this.board.getFEN();

      localStorage.setItem('savedFen', fen);

      this.chessEngine.load(fen);

      if (this.chessEngine.isGameOver()) {
        const turn = this.chessEngine.turn(); // 'w' or 'b'
        const winner = turn === 'w' ? 'Black' : 'White'; // because the player who can't move loses
        this.gameOver = true;
        this.winnerMessage = `Checkmate! ${winner} wins`;
        localStorage.removeItem('savedFen');

        window.parent.postMessage({ type: 'gameOver' }, '*');
      } else {
        window.parent.postMessage({ type: 'move', fen }, '*');
      }
    });
  }

  resetGame() {
    this.board.reset();
    this.gameOver = false;
    this.winnerMessage = '';
    localStorage.removeItem('savedFen'); // Clear stored game state

    window.parent.postMessage({ type: 'newGame' }, '*');
  }

  receiveMove(event: MessageEvent) {
    if (event?.data?.type === 'move') {
      this.board?.setFEN(event.data.fen);
    }

    if (event?.data?.type === 'toggleInput') {
      this.isDisabled = !!event.data.disable;
    }

    if (event?.data?.type === 'reset') {
      this.resetGame();
    }
  }
}
