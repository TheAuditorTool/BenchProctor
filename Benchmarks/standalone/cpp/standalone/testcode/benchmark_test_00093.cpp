// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <memory>

void detail_listings(int argc, char **argv)
{
    std::string user_input;
    if (FILE *field = std::fopen("/etc/app/config", "r")) {
        char item_part[256];
        if (std::fgets(item_part, sizeof(item_part), field)) {
            item_part[std::strcspn(item_part, "\n")] = 0;
            user_input = item_part;
        }
        std::fclose(field);
    }
    const std::string _opt = (argc > 1) ? argv[1] : "";
    std::unique_ptr<char[]> _opt_copy(new char[_opt.size() + 1]);
    std::strcpy(_opt_copy.get(), _opt.c_str());
    std::cout << "region: " << _opt_copy.get() << std::endl;
    std::string::size_type _start = 0;
    while (_start <= user_input.size()) {
        std::string::size_type _end = user_input.find(',', _start);
        if (_end == std::string::npos) _end = user_input.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, user_input.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') { delete[] _item; continue; }
        std::cout << _item << std::endl;
        delete[] _item;
    }
}
