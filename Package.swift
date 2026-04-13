// swift-tools-version:5.3

import Foundation
import PackageDescription

var sources = ["src/parser.c"]
if FileManager.default.fileExists(atPath: "src/scanner.c") {
    sources.append("src/scanner.c")
}

let package = Package(
    name: "TreeSitterNand2tetrisJack",
    products: [
        .library(name: "TreeSitterNand2tetrisJack", targets: ["TreeSitterNand2tetrisJack"]),
    ],
    dependencies: [
        .package(name: "SwiftTreeSitter", url: "https://github.com/tree-sitter/swift-tree-sitter", from: "0.9.0"),
    ],
    targets: [
        .target(
            name: "TreeSitterNand2tetrisJack",
            dependencies: [],
            path: ".",
            sources: sources,
            resources: [
                .copy("queries")
            ],
            publicHeadersPath: "bindings/swift",
            cSettings: [.headerSearchPath("src")]
        ),
        .testTarget(
            name: "TreeSitterNand2tetrisJackTests",
            dependencies: [
                "SwiftTreeSitter",
                "TreeSitterNand2tetrisJack",
            ],
            path: "bindings/swift/TreeSitterNand2tetrisJackTests"
        )
    ],
    cLanguageStandard: .c11
)
