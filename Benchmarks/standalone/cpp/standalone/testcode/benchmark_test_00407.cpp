// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void close_carriers(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(user_input.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    std::memcpy(_out, _part.data(), _part.size());
    std::cout << std::string(_out, _part.size()).size() << std::endl;
}
