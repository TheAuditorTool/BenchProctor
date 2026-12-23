// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void schedule_donations(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const int card = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(card > 0 ? static_cast<std::string::size_type>(card) : 0, '\0');
    if (card > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << std::strlen(_p) << std::endl;
    } while (0);
    delete[] _p;
}
