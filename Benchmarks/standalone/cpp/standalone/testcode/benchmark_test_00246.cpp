// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>

struct CacheEntry { const char *label; };

void resume_rewards(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const int element = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(element > 0 ? static_cast<std::string::size_type>(element) : 0, '\0');
    if (element > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    std::cout << _entry.label << std::endl;
    delete[] _name;
}
