using Microsoft.AspNetCore.Mvc;
using TP3.Models;
using TP3.Repositories;

namespace TP3.Controllers
{
    [Route("api/[controller]")]
    [ApiController]
    public class VoitureController : ControllerBase
    {
        private readonly IVoitureRepository _voitureRepository;

        public VoitureController(IVoitureRepository voitureRepository)
        {
            _voitureRepository = voitureRepository;
        }

        [HttpGet("GetVoitures")]
        public async Task<ActionResult<List<Voiture>>> GetVoiture()
        {
            var voitures = await _voitureRepository.GetAllAsync();
            return Ok(voitures);
        }

        [HttpGet("GetVoituresById/{id}")]
        public async Task<ActionResult<Voiture>> GetVoituresById(int id)
        {
            var voiture = await _voitureRepository.GetByIdAsync(id);
            if (voiture == null)
            {
                return NotFound();
            }
            return Ok(voiture);
        }

        [HttpPost("AddVoiture")]
        public async Task<ActionResult<Voiture>> AddVoiture(Voiture voiture)
        {
            if (voiture == null)
            {
                return BadRequest();
            }
            if (string.IsNullOrEmpty(voiture.Name))
            {
                return BadRequest("Name is required");
            }
            if (string.IsNullOrEmpty(voiture.Model))
            {
                return BadRequest("Model is required");
            }

            var createdVoiture = await _voitureRepository.AddAsync(voiture);
            return CreatedAtAction(nameof(GetVoituresById), new { id = createdVoiture.Id }, createdVoiture);
        }

        [HttpPut("UpdateVoiture/{id}")]
        public async Task<ActionResult<Voiture>> UpdateVoiture(int id, Voiture voiture)
        {
            var updatedVoiture = await _voitureRepository.UpdateAsync(id, voiture);
            if (updatedVoiture == null)
            {
                return NotFound();
            }
            return Ok(updatedVoiture);
        }

        [HttpDelete("DeleteVoiture/{id}")]
        public async Task<ActionResult> DeleteVoiture(int id)
        {
            var deleted = await _voitureRepository.DeleteAsync(id);
            if (!deleted)
            {
                return NotFound();
            }
            return Ok();
        }
    }
}
