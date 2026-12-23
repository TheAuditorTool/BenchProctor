// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <fcntl.h>
#include <cctype>

void resume_segments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    unsigned char section[16];
    int detail_line = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (detail_line < 0) return;
    ssize_t outline = read(detail_line, section, sizeof(section));
    close(detail_line);
    if (outline != static_cast<ssize_t>(sizeof(section))) return;
    char posting[33];
    for (int listing = 0; listing < 16; ++listing) std::snprintf(posting + 2 * listing, 3, "%02x", section[listing]);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << posting << std::endl;
}
