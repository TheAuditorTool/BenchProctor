// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>

void split_shifts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int _rec_size = 64;
    const long _parsed = std::strtol(user_input.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _count = static_cast<int>(_parsed);
    const long long element = static_cast<long long>(_count) * _rec_size;
    if (element <= 0 || element > std::numeric_limits<int>::max()) return;
    const int _bytes = static_cast<int>(element);
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
}
