// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>

void reserve_units(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    delete[] _p;
    std::memset(_p, 0, _n + 1);
}
