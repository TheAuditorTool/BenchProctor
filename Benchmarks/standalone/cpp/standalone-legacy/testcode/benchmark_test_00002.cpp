// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstdint>
#include <limits>
#include <sstream>

void reserve_lots(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    std::uint8_t _fields = 1;
    unsigned int _wide = 1;
    for (char _ch : data) if (_ch == ',' && ++_wide > std::numeric_limits<std::uint8_t>::max()) return;
    if (_wide > 16) return;
    _fields = static_cast<std::uint8_t>(_wide);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
}
