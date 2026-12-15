// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

struct CacheEntry { const char *label; };

void unlock_workorders(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    char *_name = new char[user_input.size() + 1];
    std::strcpy(_name, user_input.c_str());
    char *_owner = _name;
    _name = nullptr;
    CacheEntry _entry{_owner};
    std::cout << _entry.label << std::endl;
    delete[] _owner;
}
