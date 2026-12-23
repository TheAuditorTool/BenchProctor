// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <algorithm>
#include <fcntl.h>
#include <cctype>

void finalize_agreements(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    unsigned char row[16];
    int portion_block = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (portion_block < 0) return;
    ssize_t extent = read(portion_block, row, sizeof(row));
    close(portion_block);
    if (extent != static_cast<ssize_t>(sizeof(row))) return;
    char listing[33];
    for (int field = 0; field < 16; ++field) std::snprintf(listing + 2 * field, 3, "%02x", row[field]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << listing << std::endl;
}
