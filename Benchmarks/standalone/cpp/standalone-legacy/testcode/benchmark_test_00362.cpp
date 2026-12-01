// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void benchmark_test_00362(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    delete[] _p;
    _p = nullptr;
}
