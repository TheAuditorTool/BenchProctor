// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <functional>

void reopen_leases(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto _prefixed = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = _prefixed(user_input);
    std::string::size_type _start = 0;
    while (_start <= data.size()) {
        std::string::size_type _end = data.find(',', _start);
        if (_end == std::string::npos) _end = data.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, data.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
}
