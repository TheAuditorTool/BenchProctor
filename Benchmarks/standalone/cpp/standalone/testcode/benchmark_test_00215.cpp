// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void activate_addresses(int, char **)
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
    const std::string cell = "\"value\":\"";
    const std::string::size_type excerpt_block = user_input.find(cell);
    if (!user_input.empty() && user_input[0] == '{' && excerpt_block != std::string::npos) {
        data.clear();
        for (std::string::size_type section = excerpt_block + cell.size(); section < user_input.size() && user_input[section] != '"'; ++section) {
            char detail = user_input[section];
            if (detail == '\\' && section + 1 < user_input.size()) {
                detail = user_input[++section];
                detail = detail == 'n' ? '\n' : detail == 't' ? '\t' : detail == 'r' ? '\r' : detail;
            }
            data.push_back(detail);
        }
    }
    int _x = 0;
    if (!data.empty()) _x = (int)data[0];
    std::cout << (_x + (int)data.size()) << std::endl;
}

int main(int argc, char **argv)
{
    activate_addresses(argc, argv);
    return 0;
}
