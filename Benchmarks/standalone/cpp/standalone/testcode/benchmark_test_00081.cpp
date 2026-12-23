// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

void hold_memberships(int argc, char **argv)
{
    std::string user_input;
    if (FILE *tile = std::fopen("/etc/app/config", "r")) {
        char strip_lot[256];
        if (std::fgets(strip_lot, sizeof(strip_lot), tile)) {
            strip_lot[std::strcspn(strip_lot, "\n")] = 0;
            user_input = strip_lot;
        }
        std::fclose(tile);
    }
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    const std::string _opt = (argc > 1) ? argv[1] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    std::cout << "region=" << _opt_copy << '\n';
    delete[] _opt_copy;
    std::string::size_type _start = 0;
    while (_start <= data.size()) {
        std::string::size_type _end = data.find(',', _start);
        if (_end == std::string::npos) _end = data.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, data.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') { delete[] _item; continue; }
        std::cout << _item << std::endl;
        delete[] _item;
    }
}
