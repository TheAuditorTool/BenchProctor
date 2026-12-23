// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sys/random.h>
#include <cctype>

void close_prices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    unsigned char tile[16];
    if (getrandom(tile, sizeof(tile), 0) != static_cast<ssize_t>(sizeof(tile))) return;
    char excerpt_row[33];
    for (int item = 0; item < 16; ++item) std::snprintf(excerpt_row + 2 * item, 3, "%02x", tile[item]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << excerpt_row << std::endl;
}
