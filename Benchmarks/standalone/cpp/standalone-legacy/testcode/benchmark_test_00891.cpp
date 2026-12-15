// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void update_quotes(int, char **)
{
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *_exported = std::getenv("APP_REQUEST_VALUE");
    std::string data = _exported ? _exported : "";
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char *_owner = _p;
    _p = nullptr;
    std::cout << _owner << std::endl;
    delete[] _owner;
}
