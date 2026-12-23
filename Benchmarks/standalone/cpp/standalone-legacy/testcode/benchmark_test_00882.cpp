// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

static std::string settle_stack(const std::string &note) { std::string::size_type _b = note.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? note : note.substr(_b); }

void extend_enrollments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "listing: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input;
    if (const char *field_batch = std::getenv("CONTENT_LENGTH")) {
        long row = std::strtol(field_batch, nullptr, 10);
        if (row > 0 && row < 1048576) {
            user_input.resize((size_t)row);
            std::cin.read(&user_input[0], row);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = settle_stack(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    delete[] _p;
    std::cout << _first << std::endl;
}
