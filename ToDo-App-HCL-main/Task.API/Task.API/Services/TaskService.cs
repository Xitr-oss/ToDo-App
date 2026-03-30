using Task.API.Models;
using Task.API.Repositories;

namespace Task.API.Services
{
    // Service class - contains all business logic for tasks
    public class TaskService : ITaskService
    {
        private readonly ITaskRepository _taskRepository;

        public TaskService(ITaskRepository taskRepository)
        {
            _taskRepository = taskRepository;
        }

        public async Task<TodoDto> CreateAsync(CreateTodoDto dto)
        {
            var todo = new Todo
            {
                Title = dto.Title,
                Description = dto.Description,
                IsCompleted = false,
                CreatedAt = DateTime.Now
            };

            var createdTodo = await _taskRepository.AddAsync(todo);

            return MapTodoToDto(createdTodo);
        }

        public async Task<List<TodoDto>> GetAllAsync()
        {
            var todos = await _taskRepository.GetAllAsync();

            return todos
                .Select(MapTodoToDto)
                .ToList();
        }

        public async Task<TodoDto?> GetByIdAsync(int id)
        {
            var todo = await _taskRepository.GetByIdAsync(id);
            if (todo == null) return null;

            return MapTodoToDto(todo);
        }

        public async Task<TodoDto?> UpdateAsync(int id, UpdateTodoDto dto)
        {
            var todo = await _taskRepository.GetByIdAsync(id);
            if (todo == null) return null;

            todo.Title = dto.Title;
            todo.Description = dto.Description;
            todo.IsCompleted = dto.IsCompleted;
            await _taskRepository.UpdateAsync(todo);

            return MapTodoToDto(todo);
        }

        public async Task<TodoDto?> UpdateStatusAsync(int id, UpdateTodoStatusDto dto)
        {
            var todo = await _taskRepository.GetByIdAsync(id);
            if (todo == null) return null;

            todo.IsCompleted = dto.IsCompleted;
            await _taskRepository.UpdateAsync(todo);

            return MapTodoToDto(todo);
        }

        public async Task<bool> DeleteAsync(int id)
        {
            return await _taskRepository.DeleteAsync(id);
        }

        private static TodoDto MapTodoToDto(Todo todo)
        {
            return new TodoDto
            {
                Id = todo.Id,
                Title = todo.Title,
                Description = todo.Description ?? string.Empty,
                IsCompleted = todo.IsCompleted ?? false
            };
        }
    }
}
