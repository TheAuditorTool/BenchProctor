// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <sys/random.h>
#include <cctype>

void merge_shipments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    unsigned char extent[16];
    if (getrandom(extent, sizeof(extent), 0) != static_cast<ssize_t>(sizeof(extent))) return;
    char posting_block[33];
    for (int listing = 0; listing < 16; ++listing) std::snprintf(posting_block + 2 * listing, 3, "%02x", extent[listing]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << posting_block << std::endl;
}
