using System.ComponentModel.DataAnnotations;

namespace Task.API.Models
{
    public class CreateTodoDto
    {
        [Required]
        [StringLength(255, MinimumLength = 3)]
        public required string Title { get; set; }

        [StringLength(500)]
        public string? Description { get; set; }

    }
}
