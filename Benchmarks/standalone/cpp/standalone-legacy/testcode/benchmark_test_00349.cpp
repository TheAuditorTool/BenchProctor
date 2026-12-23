// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <functional>

void rank_allocations(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    auto summary = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = summary(user_input);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "view: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
}
