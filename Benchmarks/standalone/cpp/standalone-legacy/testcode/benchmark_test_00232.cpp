// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void rate_quotes(int, char **)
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
    std::string::size_type record = user_input.size();
    while (record > 0 && (user_input[record - 1] == ' ' || user_input[record - 1] == '\t')) --record;
    std::string data = user_input.substr(0, record);
    static const std::regex paragraph_strip("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string passage = std::regex_replace(data.substr(0, 1024), paragraph_strip, std::string("****"));
    std::cerr << "login attempt user=" << passage << std::endl;
}
