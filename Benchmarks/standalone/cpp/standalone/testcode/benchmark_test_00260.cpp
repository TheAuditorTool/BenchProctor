// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void reschedule_benefits(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type content = 1048576;
    auto notice_unit = [content](const std::string &text) { return text.size() > content ? text.substr(0, content) : text; };
    std::string data = notice_unit(user_input);
    std::string piece = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string _script = std::string("getent hosts -- ") + piece + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}

int main(int argc, char **argv)
{
    reschedule_benefits(argc, argv);
    return 0;
}
