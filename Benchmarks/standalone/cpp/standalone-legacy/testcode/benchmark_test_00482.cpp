// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>

void plan_products(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    int _last_digit;
    bool _digit_set = false;
    for (char _ch : data) if (_ch >= '0' && _ch <= '9') { _last_digit = _ch - '0'; _digit_set = true; }
    if (_digit_set) std::cout << "last digit " << _last_digit << std::endl;
}
