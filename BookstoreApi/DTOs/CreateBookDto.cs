using System.ComponentModel.DataAnnotations;

namespace BookstoreApi.DTOs;

public class CreateBookDto
{
    [Required(ErrorMessage = "Title is required.")]
    public string Title { get; set; } = string.Empty;

    public string Author { get; set; } = string.Empty;

    [Required(ErrorMessage = "ISBN is required.")]
    public string ISBN { get; set; } = string.Empty;

    public string Category { get; set; } = string.Empty;

    [Range(0, int.MaxValue, ErrorMessage = "Available copies cannot be negative.")]
    public int AvailableCopies { get; set; }
}
