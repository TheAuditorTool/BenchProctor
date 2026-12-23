// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstdint>
#include <limits>
#include <stdexcept>

void hold_categories(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::uint8_t _fields = 1;
    unsigned int listing = 1;
    for (char _ch : data) if (_ch == ',' && ++listing > std::numeric_limits<std::uint8_t>::max()) return;
    if (listing > 16) return;
    _fields = static_cast<std::uint8_t>(listing);
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
}
