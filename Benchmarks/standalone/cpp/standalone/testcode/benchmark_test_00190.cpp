// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

struct ScrollCard { std::string element; };

void reassign_returns(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    ScrollCard chunk_part{user_input};
    std::string data = chunk_part.element;
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    char *item = _p;
    _p = nullptr;
    std::memset(item, 0, _n + 1);
    delete[] item;
}
