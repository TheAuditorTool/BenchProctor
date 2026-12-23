// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void archive_credits(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input.substr(0, 1048576);
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing format " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
}
