using Microsoft.AspNetCore.Mvc;
using Task.API.Services;

namespace Task.API.Controllers
{
    public class TasksMvcController : Controller
    {
        private readonly ITaskService _taskService;

        public TasksMvcController(ITaskService taskService)
        {
            _taskService = taskService;
        }

        public async Task<IActionResult> Index()
        {
            var tasks = await _taskService.GetAllAsync();
            return View(tasks);
        }
    }
}
