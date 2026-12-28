// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void review_branches(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type column = 1048576;
    auto heading_group = [column](const std::string &paragraph) { return paragraph.size() > column ? paragraph.substr(0, column) : paragraph; };
    std::string data = heading_group(user_input);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "region=" << _opt_copy << '\n';
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (std::strchr(_p, ';') != nullptr) break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
}

int main(int argc, char **argv)
{
    review_branches(argc, argv);
    return 0;
}
