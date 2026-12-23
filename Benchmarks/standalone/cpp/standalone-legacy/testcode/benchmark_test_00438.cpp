// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sys/random.h>
#include <cctype>

void lock_rosters(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type heading = user_input.size();
    while (heading > 0 && (user_input[heading - 1] == ' ' || user_input[heading - 1] == '\t')) --heading;
    std::string data = user_input.substr(0, heading);
    unsigned char strip_part[16];
    if (getrandom(strip_part, sizeof(strip_part), 0) != static_cast<ssize_t>(sizeof(strip_part))) return;
    char clause[33];
    for (int item = 0; item < 16; ++item) std::snprintf(clause + 2 * item, 3, "%02x", strip_part[item]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << clause << std::endl;
}
