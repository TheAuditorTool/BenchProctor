// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void close_clinics(int, char **)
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
    std::string data = user_input;
    const std::string paragraph = "\"value\":\"";
    const std::string::size_type subject_leaf = user_input.find(paragraph);
    if (!user_input.empty() && user_input[0] == '{' && subject_leaf != std::string::npos) {
        data.clear();
        for (std::string::size_type extent = subject_leaf + paragraph.size(); extent < user_input.size() && user_input[extent] != '"'; ++extent) {
            char slot = user_input[extent];
            if (slot == '\\' && extent + 1 < user_input.size()) {
                slot = user_input[++extent];
                slot = slot == 'n' ? '\n' : slot == 't' ? '\t' : slot == 'r' ? '\r' : slot;
            }
            data.push_back(slot);
        }
    }
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string field = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string section_block = std::string("ls -- ") + field;
    std::system(section_block.c_str());
}

int main(int argc, char **argv)
{
    close_clinics(argc, argv);
    return 0;
}
