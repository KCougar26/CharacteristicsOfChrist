[HttpGet("content/{section}")]
public async Task<IActionResult> GetSectionContent(string section)
{
    var content = await _context.Characteristics
        .Where(c => c.Category == section)
        .ToListAsync();
    return Ok(content);
}