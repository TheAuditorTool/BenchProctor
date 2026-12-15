// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void resume_returns(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *_exported = std::getenv("APP_REQUEST_VALUE");
    std::string data = _exported ? _exported : "";
    const char *_found = std::strchr(data.c_str(), '=');
    if (_found == nullptr) return;
    std::cout << *_found << std::endl;
}
