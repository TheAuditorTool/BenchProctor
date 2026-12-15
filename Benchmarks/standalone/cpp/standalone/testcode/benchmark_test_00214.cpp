// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <algorithm>

void summarize_proposals(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _cmd = std::string("getent passwd -- ") + arg;
    execl("/bin/sh", "sh", "-c", _cmd.c_str(), (char *)nullptr);
}
