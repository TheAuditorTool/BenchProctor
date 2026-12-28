// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void merge_categories(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "locale=" << _opt_copy << '\n';
    } while (0);
    delete[] _opt_copy;
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    for (std::string::size_type paragraph = 0; paragraph < user_input.size(); ++paragraph) {
        if (user_input[paragraph] == '%' && paragraph + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(paragraph + 1, 2).c_str(), nullptr, 16));
            paragraph += 2;
        } else { data.push_back(user_input[paragraph]); }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (_p[0] == '\0') break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
}

int main(int argc, char **argv)
{
    merge_categories(argc, argv);
    return 0;
}
