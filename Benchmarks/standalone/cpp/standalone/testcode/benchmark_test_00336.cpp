// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void benchmark_test_00336(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    char _dst[16];
    if (user_input.size() < sizeof(_dst)) std::strcpy(_dst, user_input.c_str());
    else _dst[0] = '\0';
    std::cout << _dst << std::endl;
}
