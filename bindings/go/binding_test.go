package tree_sitter_nand2tetris_jack_test

import (
	"testing"

	tree_sitter "github.com/tree-sitter/go-tree-sitter"
	tree_sitter_nand2tetris_jack "github.com/msiadak/tree-sitter-nand2tetris-jack/bindings/go"
)

func TestCanLoadGrammar(t *testing.T) {
	language := tree_sitter.NewLanguage(tree_sitter_nand2tetris_jack.Language())
	if language == nil {
		t.Errorf("Error loading Nand2Tetris Jack language grammar")
	}
}
