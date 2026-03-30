using Microsoft.AspNetCore.Mvc;
using Task.API.Models;
using Task.API.Services;

namespace Task.API.Controllers
{
    [Route("api/tasks")]
    [ApiController]
    public class TaskController : ControllerBase
    {
        // Use the service instead of DbContext directly
        private readonly ITaskService _taskService;

        // Constructor - gets service from dependency injection
        public TaskController(ITaskService taskService)
        {
            _taskService = taskService;
        }
        [HttpPost]
        public async Task<IActionResult> Create(CreateTodoDto dto)
        {
            var result = await _taskService.CreateAsync(dto);
            return Ok(result);
        }

        [HttpGet]
        public async Task<IActionResult> GetAll()
        {
            var todos = await _taskService.GetAllAsync();
            return Ok(todos);
        }

        [HttpGet("{id}")]
        public async Task<IActionResult> GetById(int id)
        {
            var todo = await _taskService.GetByIdAsync(id);
            if (todo == null) return NotFound();

            return Ok(todo);
        }


        [HttpPut("{id}")]
        public async Task<IActionResult> Update(int id, UpdateTodoDto dto)
        {
            var result = await _taskService.UpdateAsync(id, dto);
            if (result == null) return NotFound();

            return Ok(result);
        }

        [HttpPatch("{id}/status")]
        public async Task<IActionResult> UpdateStatus(int id, UpdateTodoStatusDto dto)
        {
            var result = await _taskService.UpdateStatusAsync(id, dto);
            if (result == null) return NotFound();

            return Ok(result);
        }

        [HttpDelete("{id}")]
        public async Task<IActionResult> Delete(int id)
        {
            var success = await _taskService.DeleteAsync(id);
            if (!success) return NotFound();

            return NoContent();
        }
    }
}
