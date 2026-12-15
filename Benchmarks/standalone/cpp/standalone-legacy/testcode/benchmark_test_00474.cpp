// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <memory>

void rank_visits(int, char **)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::string::size_type _start = 0;
    while (_start <= user_input.size()) {
        std::string::size_type _end = user_input.find(',', _start);
        if (_end == std::string::npos) _end = user_input.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), user_input.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
}
