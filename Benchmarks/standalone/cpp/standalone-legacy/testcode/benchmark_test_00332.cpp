// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>

void confirm_warehouses(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
}
