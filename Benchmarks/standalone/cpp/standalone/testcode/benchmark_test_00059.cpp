// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <map>

void reserve_prescriptions(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    char _dst[16];
    std::snprintf(_dst, sizeof(_dst), "%s", data.c_str());
    std::cout << _dst << std::endl;
}
