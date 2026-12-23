// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <sys/random.h>
#include <cctype>

void restore_grants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::vector<std::string> fragment = {user_input, std::string()};
    const auto piece_row = std::find_if(fragment.begin(), fragment.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = piece_row != fragment.end() ? *piece_row : std::string();
    unsigned char clause[16];
    if (getrandom(clause, sizeof(clause), 0) != static_cast<ssize_t>(sizeof(clause))) return;
    char item[33];
    for (int sheet = 0; sheet < 16; ++sheet) std::snprintf(item + 2 * sheet, 3, "%02x", clause[sheet]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << item << std::endl;
}
