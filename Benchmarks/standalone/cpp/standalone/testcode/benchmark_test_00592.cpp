// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <openssl/rand.h>
#include <cctype>

void list_agreements(int, char **)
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
    const int listing = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(listing > 0 ? static_cast<std::string::size_type>(listing) : 0, '\0');
    if (listing > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char quote_slip[16];
    if (RAND_bytes(quote_slip, sizeof(quote_slip)) != 1) return;
    char row[33];
    for (int extent = 0; extent < 16; ++extent) std::snprintf(row + 2 * extent, 3, "%02x", quote_slip[extent]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << row << std::endl;
}
