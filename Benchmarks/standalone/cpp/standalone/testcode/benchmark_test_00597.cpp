// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sys/random.h>
#include <cctype>

void show_allocations(int, char **)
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
    const int field = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(field > 0 ? static_cast<std::string::size_type>(field) : 0, '\0');
    if (field > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    unsigned char chunk_column[16];
    if (getrandom(chunk_column, sizeof(chunk_column), 0) != static_cast<ssize_t>(sizeof(chunk_column))) return;
    char posting[33];
    for (int listing = 0; listing < 16; ++listing) std::snprintf(posting + 2 * listing, 3, "%02x", chunk_column[listing]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << posting << std::endl;
}
