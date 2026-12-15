// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

void reopen_tenants(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *_exported = std::getenv("APP_REQUEST_VALUE");
    std::string data = _exported ? _exported : "";
    char _dst[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
}
