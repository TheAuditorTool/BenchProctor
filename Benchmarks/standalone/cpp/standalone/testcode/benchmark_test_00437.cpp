// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <memory>

void show_surveys(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "format: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::unique_ptr<char[]> _p(new char[16]);
    std::strcpy(_p.get(), "pending");
    std::cout << _p.get() << std::endl;
    _p.reset(new char[data.size() + 1]);
    std::strcpy(_p.get(), data.c_str());
    std::cout << _p.get() << std::endl;
}

int main(int argc, char **argv)
{
    show_surveys(argc, argv);
    return 0;
}
