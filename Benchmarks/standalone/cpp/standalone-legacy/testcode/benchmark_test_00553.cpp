// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <functional>
#include <openssl/rand.h>
#include <cctype>

void submit_contacts(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto cell = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = cell(user_input);
    unsigned char column_part[16];
    if (RAND_bytes(column_part, sizeof(column_part)) != 1) return;
    char item[33];
    for (int fragment = 0; fragment < 16; ++fragment) std::snprintf(item + 2 * fragment, 3, "%02x", column_part[fragment]);
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << item << std::endl;
}
