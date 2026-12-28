// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

static std::string tidy_record(const std::string &item) { std::string::size_type _b = item.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? item : item.substr(_b); }

void restore_articles(int argc, char **argv)
{
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "showing format " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = tidy_record(user_input);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    delete[] _p;
    char _first = _p[0];
    std::cout << _first << std::endl;
}

int main(int argc, char **argv)
{
    restore_articles(argc, argv);
    return 0;
}
