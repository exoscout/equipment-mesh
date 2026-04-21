package com.example.backend.config;

import com.example.backend.model.Item;
import com.example.backend.model.User;
import com.example.backend.repository.ItemRepository;
import com.example.backend.repository.UserRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.context.annotation.Bean;
import org.springframework.context.annotation.Configuration;

@Configuration
public class DataSeeder {

    @Bean
    public CommandLineRunner loadData(UserRepository userRepository, ItemRepository itemRepository) {
        return args -> {
            // Create dummy users
            User rahul = new User("Rahul Sharma", "rahul@example.com", "Block A", "214", 4.8, "https://i.pravatar.cc/150?img=11");
            User sanjay = new User("Sanjay", "sanjay@example.com", "Block C", "102", 5.0, "https://i.pravatar.cc/150?img=12");
            User rohan = new User("Rohan", "rohan@example.com", "Block B", "305", 3.5, "https://i.pravatar.cc/150?img=13");
            userRepository.save(rahul);
            userRepository.save(sanjay);
            userRepository.save(rohan);

            // Create items owned by Rahul
            Item calc = new Item();
            calc.setName("Scientific Calculator");
            calc.setCategory("Electronics");
            calc.setOwner(rahul);
            calc.setStatus("Available");
            calc.setIsPublic(true);
            calc.setTrustRequired(3);
            calc.setPriceType("Free");
            itemRepository.save(calc);

            // Create items owned by Sanjay
            Item graphCalc = new Item();
            graphCalc.setName("Graphing Calculator");
            graphCalc.setCategory("Electronics");
            graphCalc.setOwner(sanjay);
            graphCalc.setStatus("Lent Out");
            graphCalc.setIsPublic(true);
            graphCalc.setPriceType("Paid");
            graphCalc.setPriceRate(20.0);
            itemRepository.save(graphCalc);

            // Create items owned by Rohan
            Item arduino = new Item();
            arduino.setName("Arduino Uno Kit");
            arduino.setCategory("Electronics");
            arduino.setOwner(rohan);
            arduino.setStatus("Available");
            arduino.setIsPublic(true);
            arduino.setPriceType("Free");
            itemRepository.save(arduino);
        };
    }
}
