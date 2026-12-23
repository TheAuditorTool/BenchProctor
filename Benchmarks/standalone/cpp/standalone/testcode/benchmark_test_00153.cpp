// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/rand.h>
#include <cctype>

void transfer_grants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    unsigned char row[16];
    if (RAND_bytes(row, sizeof(row)) != 1) return;
    char listing_tile[33];
    for (int extent = 0; extent < 16; ++extent) std::snprintf(listing_tile + 2 * extent, 3, "%02x", row[extent]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << listing_tile << std::endl;
}
