
package com.pricewise.pricewise;

import java.util.List;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/history")
@CrossOrigin(origins = "http://127.0.0.1:5500")
public class PriceHistoryController {

    private final PriceHistoryRepository historyRepository;

    public PriceHistoryController(PriceHistoryRepository historyRepository) {
        this.historyRepository = historyRepository;
    }

    @GetMapping("/{productName}")
    public List<PriceHistory> getPriceHistory(@PathVariable String productName) {
    return historyRepository.findTop20ByProductNameOrderByIdDesc(productName);
    }
}
