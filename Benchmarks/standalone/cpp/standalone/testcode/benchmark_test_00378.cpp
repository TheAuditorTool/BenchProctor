// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>

void reserve_collections(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    auto memo_sheet = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = memo_sheet(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) { delete[] _p; return; }
    delete[] _p;
}

int main(int argc, char **argv)
{
    reserve_collections(argc, argv);
    return 0;
}
