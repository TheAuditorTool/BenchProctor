// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void tally_locations(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type _start = 0;
    while (_start <= user_input.size()) {
        std::string::size_type _end = user_input.find(',', _start);
        if (_end == std::string::npos) _end = user_input.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, user_input.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
}
