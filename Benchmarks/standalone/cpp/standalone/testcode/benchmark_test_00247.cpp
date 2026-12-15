// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void duplicate_deliveries(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    char _dst[32];
    if (user_input.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", user_input.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
}
