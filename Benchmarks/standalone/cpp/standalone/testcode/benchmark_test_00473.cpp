// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sys/random.h>
#include <cctype>

void cancel_workorders(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    unsigned char extent[16];
    if (getrandom(extent, sizeof(extent), 0) != static_cast<ssize_t>(sizeof(extent))) return;
    char detail_card[33];
    for (int section = 0; section < 16; ++section) std::snprintf(detail_card + 2 * section, 3, "%02x", extent[section]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << detail_card << std::endl;
}
