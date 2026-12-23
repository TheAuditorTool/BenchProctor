// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void approve_addresses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string tile = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string clause_line = std::string("ls -- ") + tile;
    std::system(clause_line.c_str());
}
