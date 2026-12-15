// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>

struct CacheEntry { const char *label; };

void resume_customers(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    CacheEntry _entry{_name};
    do {
        if (_entry.label[0] == '\0') break;
        std::cout << _entry.label << std::endl;
    } while (0);
    delete[] _name;
}
