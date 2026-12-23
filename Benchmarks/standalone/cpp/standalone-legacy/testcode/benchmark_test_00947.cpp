// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void reconcile_venues(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing region " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string::size_type row = user_input.size();
    while (row > 0 && (user_input[row - 1] == ' ' || user_input[row - 1] == '\t')) --row;
    std::string data = user_input.substr(0, row);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::string column_strip(_p);
    delete[] _p;
    std::cout << column_strip << std::endl;
}
