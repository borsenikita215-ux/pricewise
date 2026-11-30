
package com.pricewise.pricewise;

import org.springframework.data.jpa.repository.JpaRepository;
import java.util.List;

public interface PriceHistoryRepository extends JpaRepository<PriceHistory, Long> {

List<PriceHistory> findTop20ByProductNameOrderByIdDesc(String productName);

}
