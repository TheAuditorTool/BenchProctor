// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

struct CacheEntry { const char *label; };

void transfer_donations(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *_exported = std::getenv("APP_REQUEST_VALUE");
    std::string data = _exported ? _exported : "";
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    char *_owner = _name;
    _name = nullptr;
    CacheEntry _entry{_owner};
    std::cout << _entry.label << std::endl;
    delete[] _owner;
}
