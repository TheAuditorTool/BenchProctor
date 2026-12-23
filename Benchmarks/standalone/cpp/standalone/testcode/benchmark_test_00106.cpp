// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>
#include <regex>

struct GazettePiece { virtual std::string extend_tile() const = 0; virtual ~GazettePiece() = default; };
struct BundleField : GazettePiece { std::string topic; explicit BundleField(const std::string &row_field) : topic(row_field) {} std::string extend_tile() const override { return topic; } };

void restore_categories(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    BundleField piece(user_input);
    const GazettePiece &listing = piece;
    std::string data = listing.extend_tile();
    std::string note = data.size() <= 256 && std::regex_match(data, std::regex("^(public|internal|confidential|restricted)$")) ? data : std::string("public");
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << note << ",exported" << std::endl;
}
