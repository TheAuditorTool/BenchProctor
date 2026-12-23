// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>

void update_installments(int argc, char **argv)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string::size_type tile = user_input.size();
    while (tile > 0 && (user_input[tile - 1] == ' ' || user_input[tile - 1] == '\t')) --tile;
    std::string data = user_input.substr(0, tile);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "format=" << _opt_copy.get() << '\n';
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    _p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
}
