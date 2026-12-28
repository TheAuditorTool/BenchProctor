// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <algorithm>

void finalize_campaigns(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = (argc > 2) ? argv[2] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "locale: " << _opt_text << std::endl;
    char _dst[32];
    if (data.size() < sizeof(_dst) - 5) std::sprintf(_dst, "user=%s", data.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    finalize_campaigns(argc, argv);
    return 0;
}
