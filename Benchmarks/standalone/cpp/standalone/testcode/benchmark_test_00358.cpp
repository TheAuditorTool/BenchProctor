// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sys/random.h>
#include <cctype>

void transfer_budgets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *row = std::getenv("APP_REQUEST_VALUE");
    std::string data = row ? row : "";
    unsigned char passage_piece[16];
    if (getrandom(passage_piece, sizeof(passage_piece), 0) != static_cast<ssize_t>(sizeof(passage_piece))) return;
    char listing[33];
    for (int extent = 0; extent < 16; ++extent) std::snprintf(listing + 2 * extent, 3, "%02x", passage_piece[extent]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << listing << std::endl;
}
