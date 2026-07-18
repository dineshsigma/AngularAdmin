import {
  Component,
  OnInit,
  ViewChild,
  ElementRef
} from '@angular/core';
import { CommonModule } from '@angular/common';
import { createPopper } from '@popperjs/core';

@Component({
  selector: 'app-index-dropdown',
  standalone: true,
  imports: [CommonModule],
  templateUrl: './index-dropdown.html',
  styleUrls: ['./index-dropdown.css']
})
export class IndexDropdownComponent implements OnInit {

  dropdownPopoverShow = false;

  @ViewChild('btnDropdownRef', { static: false })
  btnDropdownRef!: ElementRef;

  @ViewChild('popoverDropdownRef', { static: false })
  popoverDropdownRef!: ElementRef;

  ngOnInit(): void {}

  toggleDropdown(event: Event): void {
    event.preventDefault();

    if (this.dropdownPopoverShow) {
      this.dropdownPopoverShow = false;
    } else {
      this.dropdownPopoverShow = true;
      this.createPopperMethod();
    }
  }

  createPopperMethod(): void {
    createPopper(
      this.btnDropdownRef.nativeElement,
      this.popoverDropdownRef.nativeElement,
      {
        placement: 'bottom-start'
      }
    );
  }
}