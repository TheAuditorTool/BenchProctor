// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void unlock_grants(int, char **)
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
    const std::string detail = "\"value\":\"";
    const std::string::size_type title_entry = user_input.find(detail);
    if (!user_input.empty() && user_input[0] == '{' && title_entry != std::string::npos) {
        data.clear();
        for (std::string::size_type quote = title_entry + detail.size(); quote < user_input.size() && user_input[quote] != '"'; ++quote) {
            char section = user_input[quote];
            if (section == '\\' && quote + 1 < user_input.size()) {
                section = user_input[++quote];
                section = section == 'n' ? '\n' : section == 't' ? '\t' : section == 'r' ? '\r' : section;
            }
            data.push_back(section);
        }
    }
    int _x;
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
}

int main(int argc, char **argv)
{
    unlock_grants(argc, argv);
    return 0;
}
