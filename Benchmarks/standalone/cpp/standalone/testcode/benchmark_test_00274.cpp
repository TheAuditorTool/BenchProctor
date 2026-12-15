// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>

void schedule_vouchers(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    char _dst[16];
    std::string::size_type _w = data.copy(_dst, sizeof(_dst) - 1);
    _dst[_w] = '\0';
    std::cout << _dst << std::endl;
}
