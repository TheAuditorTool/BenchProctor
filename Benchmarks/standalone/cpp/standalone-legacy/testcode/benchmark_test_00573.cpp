// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <openssl/rand.h>
#include <cctype>

void summarize_tasks(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type tile = user_input.size();
    while (tile > 0 && (user_input[tile - 1] == ' ' || user_input[tile - 1] == '\t')) --tile;
    std::string data = user_input.substr(0, tile);
    unsigned char segment_part[16];
    if (RAND_bytes(segment_part, sizeof(segment_part)) != 1) return;
    char clause[33];
    for (int cell = 0; cell < 16; ++cell) std::snprintf(clause + 2 * cell, 3, "%02x", segment_part[cell]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << clause << std::endl;
}
