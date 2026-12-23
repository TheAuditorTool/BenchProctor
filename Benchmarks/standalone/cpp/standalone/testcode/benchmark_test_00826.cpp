// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

struct BundlePage { std::string clause; };

void prioritize_purchases(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    BundlePage entry_item{user_input};
    std::string data = entry_item.clause;
    const int snapshot = 1999;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int sample = static_cast<int>(_parsed);
    int _total;
    if (__builtin_mul_overflow(sample, snapshot, &_total)) return;
    std::cout << "total=" << _total << std::endl;
}
