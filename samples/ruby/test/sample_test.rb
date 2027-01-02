require "minitest/autorun"
require "rack"

class SampleTest < Minitest::Test
  def test_reads_a_query
    assert_equal({ "a" => "1" }, Rack::Utils.parse_query("a=1"))
  end
end
