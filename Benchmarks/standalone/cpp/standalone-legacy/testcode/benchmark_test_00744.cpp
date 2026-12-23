// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void archive_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int memo = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(memo > 0 ? static_cast<std::string::size_type>(memo) : 0, '\0');
    if (memo > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string notice_card = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string _script = std::string("getent hosts -- ") + notice_card + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}
