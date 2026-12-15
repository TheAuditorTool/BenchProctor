// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

struct CacheEntry { const char *label; };
struct Payload { std::string value; };

void summarize_bookings(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    Payload _pd{user_input};
    std::string data = _pd.value;
    char *_name = new char[data.size() + 1];
    std::strcpy(_name, data.c_str());
    char *_owner = _name;
    _name = nullptr;
    CacheEntry _entry{_owner};
    std::cout << _entry.label << std::endl;
    delete[] _owner;
}
