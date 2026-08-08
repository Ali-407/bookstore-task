import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormBuilder, FormGroup, ReactiveFormsModule, Validators } from '@angular/forms';
import { ActivatedRoute, Router, RouterModule } from '@angular/router';
import { BookService } from '../../services/book.service';
import { Book } from '../../models/book.model';

@Component({
  selector: 'app-book-form',
  standalone: true,
  imports: [CommonModule, ReactiveFormsModule, RouterModule],
  templateUrl: './book-form.component.html',
  styleUrls: ['./book-form.component.css']
})
export class BookFormComponent implements OnInit {
  bookForm!: FormGroup;
  isEditMode = false;
  bookId?: number;
  loading = false;
  submitting = false;
  errorMessage = '';

  constructor(
    private fb: FormBuilder,
    private bookService: BookService,
    private route: ActivatedRoute,
    private router: Router
  ) {}

  ngOnInit(): void {
    this.initForm();
    this.checkEditMode();
  }

  initForm(): void {
    this.bookForm = this.fb.group({
      title: ['', [Validators.required]],
      author: [''],
      isbn: ['', [Validators.required]],
      category: [''],
      availableCopies: [0, [Validators.required, Validators.min(0)]]
    });
  }

  checkEditMode(): void {
    const idParam = this.route.snapshot.paramMap.get('id');
    if (idParam) {
      this.isEditMode = true;
      this.bookId = +idParam;
      this.loadBookDetails(this.bookId);
    }
  }

  loadBookDetails(id: number): void {
    this.loading = true;
    this.errorMessage = '';
    this.bookService.getBook(id).subscribe({
      next: (book) => {
        this.bookForm.patchValue({
          title: book.title,
          author: book.author,
          isbn: book.isbn,
          category: book.category,
          availableCopies: book.availableCopies
        });
        this.loading = false;
      },
      error: (err) => {
        this.errorMessage = err.message;
        this.loading = false;
      }
    });
  }

  onSubmit(): void {
    if (this.bookForm.invalid) {
      this.bookForm.markAllAsTouched();
      return;
    }

    this.submitting = true;
    this.errorMessage = '';

    const bookData: Book = this.bookForm.value;

    if (this.isEditMode && this.bookId) {
      this.bookService.updateBook(this.bookId, bookData).subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigate(['/books']);
        },
        error: (err) => {
          this.errorMessage = err.message;
          this.submitting = false;
        }
      });
    } else {
      this.bookService.createBook(bookData).subscribe({
        next: () => {
          this.submitting = false;
          this.router.navigate(['/books']);
        },
        error: (err) => {
          this.errorMessage = err.message;
          this.submitting = false;
        }
      });
    }
  }

  // Convenience getters for form validation in HTML template
  get title() { return this.bookForm.get('title'); }
  get isbn() { return this.bookForm.get('isbn'); }
  get availableCopies() { return this.bookForm.get('availableCopies'); }
}
