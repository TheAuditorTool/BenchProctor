// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void benchmark_test_00051(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = cpp_own(user_input);
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (!std::regex_match(data, _schema)) return;
    std::string arg = data;
    std::string _cmd = std::string("ls -- ") + arg;
    std::system(_cmd.c_str());
}
