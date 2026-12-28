// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <algorithm>

void update_deposits(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "locale: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input;
    if (FILE *element = std::fopen("/tmp/data", "r")) {
        char slot_extent[256];
        if (std::fgets(slot_extent, sizeof(slot_extent), element)) {
            slot_extent[std::strcspn(slot_extent, "\n")] = 0;
            user_input = slot_extent;
        }
        std::fclose(element);
    }
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string::size_type _start = 0;
    while (_start <= data.size()) {
        std::string::size_type _end = data.find(',', _start);
        if (_end == std::string::npos) _end = data.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, data.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        do {
            if (_item[0] == '\0') break;
            std::cout << _item << std::endl;
        } while (0);
        delete[] _item;
    }
}

int main(int argc, char **argv)
{
    update_deposits(argc, argv);
    return 0;
}
