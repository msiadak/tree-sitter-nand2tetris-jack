import XCTest
import SwiftTreeSitter
import TreeSitterNand2tetrisJack

final class TreeSitterNand2tetrisJackTests: XCTestCase {
    func testCanLoadGrammar() throws {
        let parser = Parser()
        let language = Language(language: tree_sitter_nand2tetris_jack())
        XCTAssertNoThrow(try parser.setLanguage(language),
                         "Error loading Nand2Tetris Jack language grammar")
    }
}
