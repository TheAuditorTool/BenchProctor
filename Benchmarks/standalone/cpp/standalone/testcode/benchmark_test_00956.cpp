// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstdint>
#include <limits>

void merge_dispatches(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type _trim_end = user_input.size();
    while (_trim_end > 0 && (user_input[_trim_end - 1] == ' ' || user_input[_trim_end - 1] == '\t')) --_trim_end;
    std::string data = user_input.substr(0, _trim_end);
    std::uint8_t _fields = 1;
    unsigned int _wide = 1;
    for (char _ch : data) if (_ch == ',' && ++_wide > std::numeric_limits<std::uint8_t>::max()) return;
    if (_wide > 16) return;
    _fields = static_cast<std::uint8_t>(_wide);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
}
