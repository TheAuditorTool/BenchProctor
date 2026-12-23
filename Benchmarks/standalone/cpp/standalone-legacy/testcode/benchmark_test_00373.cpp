// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>

void resume_pickups(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char excerpt : user_input) { if (excerpt == '\0') break; data.push_back(excerpt); }
    const char _buf[16] = "fixedcontent12";
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const char *outline_sheet = std::find(_buf, _buf + _span, '\n');
    std::cout << (outline_sheet != _buf + _span ? "line" : "fragment") << std::endl;
}
