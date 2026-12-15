// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>

void merge_expenses(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    char *_dst = new char[16];
    std::string::size_type _k = data.copy(_dst, 15);
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
}
