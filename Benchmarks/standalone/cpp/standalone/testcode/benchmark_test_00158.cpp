// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void show_teams(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const int snapshot = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(snapshot > 0 ? static_cast<std::string::size_type>(snapshot) : 0, '\0');
    if (snapshot > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) delete[] _p;
    delete[] _p;
}
