// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>

static std::string condense_unit(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void restore_transfers(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::string data = condense_unit(user_input);
    int _last_digit;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') _last_digit = _ch - '0';
    std::cout << "last digit " << _last_digit << std::endl;
}
