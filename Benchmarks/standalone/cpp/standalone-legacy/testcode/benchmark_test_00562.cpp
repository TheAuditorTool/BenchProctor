// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <limits>

void archive_rosters(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    struct { int id; int flags; } _rec;
    std::memset(&_rec, 0, sizeof(_rec));
    const long _parsed = std::strtol(user_input.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    _rec.id = static_cast<int>(_parsed);
    if (!user_input.empty()) _rec.flags = user_input.back() == '!' ? 1 : 0;
    std::cout << _rec.id << " " << _rec.flags << std::endl;
}
