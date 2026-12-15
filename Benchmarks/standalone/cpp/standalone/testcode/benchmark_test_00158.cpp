// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include <algorithm>

void list_grants(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const int _rec_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _count = static_cast<int>(_parsed);
    const long long _wide = static_cast<long long>(_count) * _rec_size;
    if (_wide <= 0 || _wide > std::numeric_limits<int>::max()) return;
    const int _bytes = static_cast<int>(_wide);
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
}
