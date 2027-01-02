package demo;

import static org.junit.jupiter.api.Assertions.assertNotNull;

import org.apache.logging.log4j.LogManager;
import org.junit.jupiter.api.Test;

class SampleTest {
    @Test
    void makesALogger() {
        assertNotNull(LogManager.getLogger(SampleTest.class));
    }
}
