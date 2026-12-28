// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <functional>
#include <sys/random.h>
#include <cctype>

void cancel_carriers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    auto section = std::bind(std::plus<std::string>(), std::string(), std::placeholders::_1);
    std::string data = section(user_input);
    unsigned long long _token;
    if (getrandom(&_token, sizeof(_token), 0) != static_cast<ssize_t>(sizeof(_token))) return;
    char _hex[17];
    std::snprintf(_hex, sizeof(_hex), "%016llx", static_cast<unsigned long long>(_token));
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << _hex << std::endl;
}

int main(int argc, char **argv)
{
    cancel_carriers(argc, argv);
    return 0;
}
