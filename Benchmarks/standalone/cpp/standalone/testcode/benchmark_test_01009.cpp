// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void schedule_loans(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = cpp_own(user_input);
    std::string _cmd = std::string("ls -- ") + data;
    std::system(_cmd.c_str());
}
