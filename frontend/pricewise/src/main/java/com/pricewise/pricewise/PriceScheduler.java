
package com.pricewise.pricewise;

import org.springframework.scheduling.annotation.Scheduled;
import org.springframework.stereotype.Component;
import java.util.List;
import java.util.Random;

@Component
public class PriceScheduler {

    private final ProductRepository productRepository;
    private final PriceHistoryRepository historyRepository;
    private final PriceAlertRepository alertRepository;
    private final Random random = new Random();

    public PriceScheduler(
        ProductRepository productRepository,
        PriceHistoryRepository historyRepository,
        PriceAlertRepository alertRepository) {
            
        this.productRepository = productRepository;
        this.historyRepository = historyRepository;
        this.alertRepository = alertRepository;
    }

    @Scheduled(fixedRate = 10000)
    public void updatePrices() {

        List<Product> products = productRepository.findAll();

        for (Product product : products) {

            double change = (random.nextDouble() * 200) - 100;

            double newPrice = Math.max(
                    100, product.getPrice() + change
            );

            product.setPrice(
                    Math.round(newPrice * 100.0) / 100.0
            );
        }

        productRepository.saveAll(products);
        for (Product product : products) {

    List<PriceAlert> alerts =
            alertRepository.findByProductNameAndTriggeredFalse(product.getName());

    for (PriceAlert alert : alerts) {

        if (product.getPrice() <= alert.getTargetPrice()) {
            alert.setTriggered(true);
            alertRepository.save(alert);
        }
    }
}

        for (Product product : products) {

            PriceHistory history = new PriceHistory();

            history.setProductName(product.getName());
            history.setStoreName(product.getStoreName());
            history.setPrice(product.getPrice());

            historyRepository.save(history);
        }
    }
}
