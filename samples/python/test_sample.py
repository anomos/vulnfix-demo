import unittest

from urllib3.util import parse_url


class SampleTest(unittest.TestCase):
    def test_reads_a_host(self):
        self.assertEqual(parse_url("https://example.com/a").host, "example.com")


if __name__ == "__main__":
    unittest.main()
