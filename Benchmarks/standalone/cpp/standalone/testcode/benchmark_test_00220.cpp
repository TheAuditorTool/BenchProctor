// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void benchmark_test_00220(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string arg = std::regex_match(data, _re) ? data : std::string("default");
    std::string _cmd = std::string("ls -- ") + arg;
    std::system(_cmd.c_str());
}
