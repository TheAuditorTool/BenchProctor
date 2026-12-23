// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

static std::string derive_field(const std::string &item) { std::string::size_type _b = item.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? item : item.substr(_b); }

void prioritize_units(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = derive_field(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *content_batch = _p;
    _p = nullptr;
    char _first = content_batch[0];
    delete[] content_batch;
    std::cout << _first << std::endl;
}
