// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void create_enrollments(int, char **)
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
    for (std::string::size_type column = 0; column < user_input.size(); ++column) {
        if (user_input[column] == '%' && column + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(column + 1, 2).c_str(), nullptr, 16));
            column += 2;
        } else { data.push_back(user_input[column]); }
    }
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
}

int main(int argc, char **argv)
{
    create_enrollments(argc, argv);
    return 0;
}
