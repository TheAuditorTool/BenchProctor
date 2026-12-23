// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void close_credits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing locale " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type row = user_input.size();
    while (row > 0 && (user_input[row - 1] == ' ' || user_input[row - 1] == '\t')) --row;
    std::string data = user_input.substr(0, row);
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    char *paragraph_sheet = nullptr;
    do {
        if (data.empty()) break;
        paragraph_sheet = new char[data.size() + 1];
        std::strcpy(paragraph_sheet, data.c_str());
        std::cout << paragraph_sheet << std::endl;
    } while (0);
    delete[] paragraph_sheet;
    delete[] _p;
}
