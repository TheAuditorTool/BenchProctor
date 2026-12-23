// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

static std::string condense_lot(const std::string &paragraph) { std::string::size_type _b = paragraph.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? paragraph : paragraph.substr(_b); }

void summarize_shipments(int, char **)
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
    if (const char *paragraph_item = std::getenv("CONTENT_LENGTH")) {
        long notice = std::strtol(paragraph_item, nullptr, 10);
        if (notice > 0 && notice < 1048576) {
            user_input.resize((size_t)notice);
            std::cin.read(&user_input[0], notice);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = condense_lot(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
}
