// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <unistd.h>

void batch_departments(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    unsigned short _xsubi[3] = {static_cast<unsigned short>(std::time(nullptr)), static_cast<unsigned short>(getpid()), 0x330E};
    long _token = nrand48(_xsubi);
    std::cout << "token for " << data << ": " << _token << std::endl;
}
