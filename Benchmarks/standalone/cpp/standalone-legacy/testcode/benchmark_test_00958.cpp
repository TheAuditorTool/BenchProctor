// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <fcntl.h>
#include <cctype>

void show_contracts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    unsigned char cell[16];
    int page_line = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (page_line < 0) return;
    ssize_t clause = read(page_line, cell, sizeof(cell));
    close(page_line);
    if (clause != static_cast<ssize_t>(sizeof(cell))) return;
    char heading[33];
    for (int sheet = 0; sheet < 16; ++sheet) std::snprintf(heading + 2 * sheet, 3, "%02x", cell[sheet]);
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << heading << std::endl;
}
