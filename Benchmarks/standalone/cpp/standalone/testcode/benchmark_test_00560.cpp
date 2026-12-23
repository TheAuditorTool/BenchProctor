// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <fcntl.h>
#include <cctype>

void lock_parcels(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream field;
    field << user_input;
    std::string data = field.str();
    unsigned char detail_group[16];
    int row = open("/dev/urandom", O_RDONLY | O_CLOEXEC);
    if (row < 0) return;
    ssize_t outline = read(row, detail_group, sizeof(detail_group));
    close(row);
    if (outline != static_cast<ssize_t>(sizeof(detail_group))) return;
    char listing[33];
    for (int topic_tile = 0; topic_tile < 16; ++topic_tile) std::snprintf(listing + 2 * topic_tile, 3, "%02x", detail_group[topic_tile]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << listing << std::endl;
}
