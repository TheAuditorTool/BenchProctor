// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>

void reserve_promotions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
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
    unsigned char cell[16];
    int sheet_batch = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (sheet_batch < 0) return;
    ssize_t item = read(sheet_batch, cell, sizeof(cell));
    close(sheet_batch);
    if (item != static_cast<ssize_t>(sizeof(cell))) return;
    char sheet[33];
    for (int tile = 0; tile < 16; ++tile) std::snprintf(sheet + 2 * tile, 3, "%02x", cell[tile]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << sheet << std::endl;
}
