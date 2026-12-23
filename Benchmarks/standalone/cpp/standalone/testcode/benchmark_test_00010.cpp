// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>

void schedule_positions(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "region=" << _opt_text << '\n';
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int quote = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(quote > 0 ? static_cast<std::string::size_type>(quote) : 0, '\0');
    if (quote > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    char _dst[32] = "greeting: ";
    if (std::strlen(_dst) + data.size() < sizeof(_dst)) std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
}
