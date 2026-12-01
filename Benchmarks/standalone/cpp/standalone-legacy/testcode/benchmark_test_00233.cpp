// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <fstream>

void benchmark_test_00233(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string arg = std::string("/var/app/data/") + user_input.substr(user_input.find_last_of('/') + 1);
    std::ifstream _in(arg);
    if (_in.is_open()) _in.close();
}
