using BookstoreApi.Data;
using BookstoreApi.DTOs;
using BookstoreApi.Models;
using Microsoft.AspNetCore.Mvc;
using Microsoft.EntityFrameworkCore;

namespace BookstoreApi.Controllers;

[ApiController]
[Route("api/[controller]")]
public class BooksController : ControllerBase
{
    private readonly BookstoreDbContext _context;

    public BooksController(BookstoreDbContext context)
    {
        _context = context;
    }

    // GET: api/books
    [HttpGet]
    public async Task<ActionResult<IEnumerable<BookDto>>> GetBooks()
    {
        var books = await _context.Books
            .Select(b => new BookDto
            {
                Id = b.Id,
                Title = b.Title,
                Author = b.Author,
                ISBN = b.ISBN,
                Category = b.Category,
                AvailableCopies = b.AvailableCopies
            })
            .ToListAsync();

        return Ok(books);
    }

    // GET: api/books/5
    [HttpGet("{id}")]
    public async Task<ActionResult<BookDto>> GetBook(int id)
    {
        var book = await _context.Books.FindAsync(id);

        if (book == null)
        {
            return NotFound(new { message = $"Book with ID {id} was not found." });
        }

        var bookDto = new BookDto
        {
            Id = book.Id,
            Title = book.Title,
            Author = book.Author,
            ISBN = book.ISBN,
            Category = book.Category,
            AvailableCopies = book.AvailableCopies
        };

        return Ok(bookDto);
    }

    // POST: api/books
    [HttpPost]
    public async Task<ActionResult<BookDto>> CreateBook(CreateBookDto createBookDto)
    {
        // Enforce ISBN uniqueness check
        bool isbnExists = await _context.Books.AnyAsync(b => b.ISBN == createBookDto.ISBN);
        if (isbnExists)
        {
            return Conflict(new { message = $"A book with ISBN '{createBookDto.ISBN}' already exists." });
        }

        var book = new Book
        {
            Title = createBookDto.Title,
            Author = createBookDto.Author,
            ISBN = createBookDto.ISBN,
            Category = createBookDto.Category,
            AvailableCopies = createBookDto.AvailableCopies
        };

        _context.Books.Add(book);
        await _context.SaveChangesAsync();

        var responseDto = new BookDto
        {
            Id = book.Id,
            Title = book.Title,
            Author = book.Author,
            ISBN = book.ISBN,
            Category = book.Category,
            AvailableCopies = book.AvailableCopies
        };

        return CreatedAtAction(nameof(GetBook), new { id = book.Id }, responseDto);
    }

    // PUT: api/books/5
    [HttpPut("{id}")]
    public async Task<IActionResult> UpdateBook(int id, UpdateBookDto updateBookDto)
    {
        var book = await _context.Books.FindAsync(id);
        if (book == null)
        {
            return NotFound(new { message = $"Book with ID {id} was not found." });
        }

        // Enforce ISBN uniqueness check if ISBN changed
        bool isbnConflict = await _context.Books
            .AnyAsync(b => b.ISBN == updateBookDto.ISBN && b.Id != id);

        if (isbnConflict)
        {
            return Conflict(new { message = $"Another book with ISBN '{updateBookDto.ISBN}' already exists." });
        }

        book.Title = updateBookDto.Title;
        book.Author = updateBookDto.Author;
        book.ISBN = updateBookDto.ISBN;
        book.Category = updateBookDto.Category;
        book.AvailableCopies = updateBookDto.AvailableCopies;

        await _context.SaveChangesAsync();

        return NoContent();
    }

    // DELETE: api/books/5
    [HttpDelete("{id}")]
    public async Task<IActionResult> DeleteBook(int id)
    {
        var book = await _context.Books.FindAsync(id);
        if (book == null)
        {
            return NotFound(new { message = $"Book with ID {id} was not found." });
        }

        _context.Books.Remove(book);
        await _context.SaveChangesAsync();

        return NoContent();
    }
}
