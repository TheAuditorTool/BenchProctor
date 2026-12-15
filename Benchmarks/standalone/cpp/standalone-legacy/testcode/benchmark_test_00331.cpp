// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void rate_carriers(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
}
