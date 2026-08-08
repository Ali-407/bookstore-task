using System.ComponentModel.DataAnnotations;

namespace BookstoreApi.Models;

public class Book
{
    public int Id { get; set; }

    [Required]
    public string Title { get; set; } = string.Empty;

    public string Author { get; set; } = string.Empty;

    [Required]
    public string ISBN { get; set; } = string.Empty;

    public string Category { get; set; } = string.Empty;

    [Range(0, int.MaxValue, ErrorMessage = "Available copies cannot be negative.")]
    public int AvailableCopies { get; set; }
}
