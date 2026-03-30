using Task.API.Models;

namespace Task.API.Services
{
    // Interface for Task Service - defines what methods are available
    public interface ITaskService
    {
        Task<List<TodoDto>> GetAllAsync();
        Task<TodoDto?> GetByIdAsync(int id);
        Task<TodoDto> CreateAsync(CreateTodoDto dto);
        Task<TodoDto?> UpdateAsync(int id, UpdateTodoDto dto);
        Task<TodoDto?> UpdateStatusAsync(int id, UpdateTodoStatusDto dto);
        Task<bool> DeleteAsync(int id);
    }
}
