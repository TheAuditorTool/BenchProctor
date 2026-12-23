// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <stdexcept>
#include <fcntl.h>
#include <cctype>

void duplicate_receipts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    unsigned char fragment[16];
    int chunk_sheet = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (chunk_sheet < 0) return;
    ssize_t cell = read(chunk_sheet, fragment, sizeof(fragment));
    close(chunk_sheet);
    if (cell != static_cast<ssize_t>(sizeof(fragment))) return;
    char heading[33];
    for (int item = 0; item < 16; ++item) std::snprintf(heading + 2 * item, 3, "%02x", fragment[item]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << heading << std::endl;
}
