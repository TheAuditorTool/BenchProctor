// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <openssl/rand.h>
#include <cctype>

void detail_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream cell;
    cell << user_input;
    std::string data = cell.str();
    unsigned char quote_column[16];
    if (RAND_priv_bytes(quote_column, sizeof(quote_column)) != 1) return;
    char fragment[33];
    for (int tile = 0; tile < 16; ++tile) std::snprintf(fragment + 2 * tile, 3, "%02x", quote_column[tile]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << fragment << std::endl;
}
