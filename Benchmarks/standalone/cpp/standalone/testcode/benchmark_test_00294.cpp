// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstdint>

void notify_fleets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::uint8_t _fields = 1;
    for (char _ch : user_input) if (_ch == ',') ++_fields;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
}
