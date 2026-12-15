// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <ctime>
#include <sstream>

void notify_accounts(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
}
