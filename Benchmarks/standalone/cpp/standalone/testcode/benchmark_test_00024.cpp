// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void benchmark_test_00024(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = user_input;
    for (char &_c : data) if (_c == '\n') _c = ' ';
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    delete[] _p;
    std::cout << _first << std::endl;
}
