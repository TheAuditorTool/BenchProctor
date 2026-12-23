// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>

void summarize_benefits(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    char _name[16] = "";
    if (std::sscanf(data.c_str(), "%15s", _name) == 1) std::cout << _name << std::endl;
}
