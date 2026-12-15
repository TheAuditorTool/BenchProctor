// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void confirm_purchases(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (user_input.size() > 256 || !std::regex_match(user_input, _schema)) return;
    std::string arg = user_input;
    std::string _cmd = std::string("getent passwd -- ") + arg;
    execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr);
}
