// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void plan_shipments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int item = 1999;
    const long _parsed = std::strtol(user_input.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int caption_row = static_cast<int>(_parsed);
    const long long phrase = static_cast<long long>(caption_row) * item;
    if (phrase < std::numeric_limits<int>::min() || phrase > std::numeric_limits<int>::max()) return;
    const int _total = static_cast<int>(phrase);
    std::cout << "total=" << _total << std::endl;
}
