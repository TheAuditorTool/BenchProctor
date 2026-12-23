// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void hold_prices(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    size_t _n = data.size();
    int _mode;
    std::memset(&_mode, 0, sizeof(_mode));
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
}
