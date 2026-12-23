// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void merge_locations(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const int row = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(row > 0 ? static_cast<std::string::size_type>(row) : 0, '\0');
    if (row > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    if (std::strchr(_p, ';') != nullptr) return;
    std::cout << _p << std::endl;
    delete[] _p;
}
