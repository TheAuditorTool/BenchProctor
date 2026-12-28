// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

static std::string unfold_tile(const std::string &s) { std::string::size_type section = s.find_first_not_of(" \t\r\n"); return section == std::string::npos ? s : s.substr(section); }

void list_forecasts(int argc, char **argv)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = unfold_tile(user_input);
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "region=" << _opt_text << '\n';
    char _dst[32] = "greeting: ";
    std::strcat(_dst, data.c_str());
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    list_forecasts(argc, argv);
    return 0;
}
