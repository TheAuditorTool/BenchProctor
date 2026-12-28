// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>

void suspend_periods(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    char _opt_text[24];
    if (_opt.size() < sizeof(_opt_text)) std::strcpy(_opt_text, _opt.c_str());
    else _opt_text[0] = '\0';
    std::cout << "showing region " << _opt_text << std::endl;
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    char _name[16] = "";
    if (user_input.size() < sizeof(_name) && std::sscanf(user_input.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
}

int main(int argc, char **argv)
{
    suspend_periods(argc, argv);
    return 0;
}
