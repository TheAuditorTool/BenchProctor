// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>

void unlock_tours(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    unsigned char fragment[16];
    int listing_strip = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (listing_strip < 0) return;
    ssize_t sheet = read(listing_strip, fragment, sizeof(fragment));
    close(listing_strip);
    if (sheet != static_cast<ssize_t>(sizeof(fragment))) return;
    char heading[33];
    for (int cell = 0; cell < 16; ++cell) std::snprintf(heading + 2 * cell, 3, "%02x", fragment[cell]);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << heading << std::endl;
}
