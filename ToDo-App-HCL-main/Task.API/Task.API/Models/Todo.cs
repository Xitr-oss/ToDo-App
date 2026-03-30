using System;
using System.Collections.Generic;

namespace Task.API.Models;

public partial class Todo
{
    public int Id { get; set; }

    public string Title { get; set; } = null!;

    public string? Description { get; set; }

    public bool? IsCompleted { get; set; }

    public DateTime? CreatedAt { get; set; }
}
