// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sys/random.h>
#include <cctype>

void resume_prices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    unsigned char sheet[16];
    if (getrandom(sheet, sizeof(sheet), 0) != static_cast<ssize_t>(sizeof(sheet))) return;
    char item_field[33];
    for (int fragment = 0; fragment < 16; ++fragment) std::snprintf(item_field + 2 * fragment, 3, "%02x", sheet[fragment]);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << item_field << std::endl;
}
