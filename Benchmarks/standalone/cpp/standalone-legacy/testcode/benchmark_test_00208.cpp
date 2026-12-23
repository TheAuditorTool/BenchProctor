// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <stdexcept>

void batch_fleets(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "sort order: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    char *notice = nullptr;
    if (std::strchr(_p, ';') != nullptr) { notice = _p; _p = nullptr; }
    delete[] _p;
    delete[] notice;
}
