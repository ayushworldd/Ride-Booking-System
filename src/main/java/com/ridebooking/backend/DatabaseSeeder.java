package com.ridebooking.backend;

import com.ridebooking.backend.entity.Driver;
import com.ridebooking.backend.repository.DriverRepository;
import org.springframework.boot.CommandLineRunner;
import org.springframework.stereotype.Component;

@Component
public class DatabaseSeeder implements CommandLineRunner {

    private final DriverRepository driverRepository;

    public DatabaseSeeder(DriverRepository driverRepository) {
        this.driverRepository = driverRepository;
    }

    @Override
    public void run(String... args) throws Exception {
        long count = driverRepository.count();
        if (count == 0) {
            Driver d1 = new Driver();
            d1.setName("Rajesh K.");
            d1.setVehicle("Suzuki Dzire");
            d1.setCarPlate("DL 1C AA 1234");
            d1.setRating(4.9);
            d1.setAvailable(true);
            d1.setLatitude(28.6139);
            d1.setLongitude(77.2090);

            Driver d2 = new Driver();
            d2.setName("Anita P.");
            d2.setVehicle("Toyota Prius");
            d2.setCarPlate("DL 2B BB 5678");
            d2.setRating(4.7);
            d2.setAvailable(true);
            d2.setLatitude(28.6200);
            d2.setLongitude(77.2150);

            Driver d3 = new Driver();
            d3.setName("Vikram S.");
            d3.setVehicle("Honda City");
            d3.setCarPlate("DL 3C CC 9012");
            d3.setRating(4.8);
            d3.setAvailable(true);
            d3.setLatitude(28.6070);
            d3.setLongitude(77.2000);

            driverRepository.save(d1);
            driverRepository.save(d2);
            driverRepository.save(d3);
            System.out.println("DatabaseSeeder: Inserted 3 dummy drivers.");
        } else {
            System.out.println("DatabaseSeeder: Drivers already exist, count=" + count);
        }
    }
}
