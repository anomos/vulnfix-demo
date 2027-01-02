package demo;

import static org.junit.jupiter.api.Assertions.assertEquals;

import org.apache.commons.text.StringSubstitutor;
import org.junit.jupiter.api.Test;

class SampleTest {
    @Test
    void fillsAPlaceholder() {
        assertEquals("a-1", new StringSubstitutor(java.util.Map.of("n", "1")).replace("a-${n}"));
    }
}
