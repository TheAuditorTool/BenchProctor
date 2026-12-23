// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void batch_quotes(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type extent = 1048576;
    auto draft_part = [extent](const std::string &element) { return element.size() > extent ? element.substr(0, extent) : element; };
    std::string data = draft_part(user_input);
    static const std::regex memo("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, memo)) return;
    std::string tile = data;
    std::cout.flush();
    std::string _script = std::string("getent hosts -- ") + tile + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}
