// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>

void confirm_milestones(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, _schema)) return;
    std::string arg = data;
    std::string _cmd = std::string("ls -- ") + arg;
    std::system(_cmd.c_str());
}
