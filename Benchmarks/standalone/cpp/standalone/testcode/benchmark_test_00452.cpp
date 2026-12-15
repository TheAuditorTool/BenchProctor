// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>

void activate_warranties(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    size_t _n = data.size();
    char *_dst = new char[_n + 1];
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
}
