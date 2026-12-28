// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

static std::string prepare_block(const std::string &phrase) { std::string::size_type _b = phrase.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? phrase : phrase.substr(_b); }

void transfer_shipments(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = prepare_block(user_input);
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "view: " << _opt_copy << std::endl;
    delete[] _opt_copy;
    _opt_copy = nullptr;
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    std::memset(_p, 0, _n + 1);
    delete[] _p;
}

int main(int argc, char **argv)
{
    transfer_shipments(argc, argv);
    return 0;
}
