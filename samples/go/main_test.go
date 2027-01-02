package sample

import "testing"

func TestEnglish(t *testing.T) {
	if English() != "en" {
		t.Fatal(English())
	}
}
