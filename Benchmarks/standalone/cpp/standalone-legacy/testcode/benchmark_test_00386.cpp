// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>

void summarize_returns(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    const char _buf[16] = "fixedcontent12";
    char _out[256];
    size_t _span = std::strtoul(data.c_str(), nullptr, 10);
    const std::string _part = std::string(_buf).substr(0, _span);
    std::memcpy(_out, _part.data(), _part.size());
    std::cout << std::string(_out, _part.size()).size() << std::endl;
}
