using Task.API.Models;

namespace Task.API.Repositories
{
    public interface ITaskRepository
    {
        global::System.Threading.Tasks.Task<List<Todo>> GetAllAsync();
        global::System.Threading.Tasks.Task<Todo?> GetByIdAsync(int id);
        global::System.Threading.Tasks.Task<Todo> AddAsync(Todo todo);
        global::System.Threading.Tasks.Task UpdateAsync(Todo todo);
        global::System.Threading.Tasks.Task<bool> DeleteAsync(int id);
    }
}
