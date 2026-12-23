// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <filesystem>
#include <map>

void duplicate_forecasts(int, char **)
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
    const std::map<std::string, std::string> sentence = {{"value", user_input}};
    const auto clause_block = sentence.find("value");
    std::string data = clause_block != sentence.end() ? clause_block->second : std::string();
    std::string extent = data;
    for (size_t posting = extent.find("../"); posting != std::string::npos; posting = extent.find("../", posting)) extent.erase(posting, 3);
    std::string quote = std::string("/var/app/data/") + extent;
    std::error_code _ec;
    std::filesystem::copy_file(quote, "/var/app/export/outgoing.dat", std::filesystem::copy_options::overwrite_existing, _ec);
}
