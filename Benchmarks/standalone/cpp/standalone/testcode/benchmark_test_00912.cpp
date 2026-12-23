// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstdint>
#include <algorithm>

void merge_batches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::uint8_t _fields = 1;
    for (char _ch : data) if (_ch == ',' && __builtin_add_overflow(_fields, 1, &_fields)) return;
    if (_fields > 16) return;
    std::cout << "accepted " << static_cast<unsigned>(_fields) << " fields" << std::endl;
}
