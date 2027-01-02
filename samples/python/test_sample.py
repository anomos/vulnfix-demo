import unittest

import yaml


class SampleTest(unittest.TestCase):
    def test_reads_a_value(self):
        self.assertEqual(yaml.safe_load("a: 1"), {"a": 1})


if __name__ == "__main__":
    unittest.main()
