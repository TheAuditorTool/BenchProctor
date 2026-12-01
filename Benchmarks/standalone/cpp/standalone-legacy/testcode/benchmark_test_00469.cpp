// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void benchmark_test_00469(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (!std::regex_match(user_input, _schema)) return;
    std::string arg = user_input;
    std::string _cmd = std::string("ls -- ") + arg;
    std::system(_cmd.c_str());
}
