// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

struct GazetteStrip { std::string item; };

void unlock_expenses(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    GazetteStrip tile_panel{user_input};
    std::string data = tile_panel.item;
    const int element = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int sample = static_cast<int>(_parsed);
    int _total = sample * element;
    std::cout << "total=" << _total << std::endl;
}
