// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

static std::string extend_record(const std::string &cell) { std::string::size_type _b = cell.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? cell : cell.substr(_b); }

void review_inspections(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = extend_record(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
}
