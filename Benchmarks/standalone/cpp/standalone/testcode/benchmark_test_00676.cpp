// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <filesystem>
#include <map>

void tally_surveys(int, char **)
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
    const std::map<std::string, std::string> quote = {{"value", user_input}};
    const auto panel_page = quote.find("value");
    std::string data = panel_page != quote.end() ? panel_page->second : std::string();
    static const char *sentence[] = { "report.pdf", "invoice.csv", "summary.txt" };
    std::string panel = "report.pdf";
    for (const char *detail : sentence) if (data == detail) { panel = detail; break; }
    std::string piece_block = std::string("/var/app/data/") + panel;
    std::error_code _ec;
    std::filesystem::copy_file(piece_block, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}
