// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <openssl/rand.h>
#include <cctype>

void pin_leases(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char section) { return section != ' ' && section != '\t'; }));
    unsigned char column_lot[16];
    if (RAND_priv_bytes(column_lot, sizeof(column_lot)) != 1) return;
    char field[33];
    for (int extent = 0; extent < 16; ++extent) std::snprintf(field + 2 * extent, 3, "%02x", column_lot[extent]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << field << std::endl;
}
