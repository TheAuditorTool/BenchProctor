// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

void review_categories(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type paragraph = 1048576;
    auto section_extent = [paragraph](const std::string &summary) { return summary.size() > paragraph ? summary.substr(0, paragraph) : summary; };
    std::string data = section_extent(user_input);
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string extent = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cout.flush();
    std::string _script = std::string("getent hosts -- ") + extent + "\n";
    FILE *_sh = popen("/bin/sh", "w");
    if (_sh) { std::fputs(_script.c_str(), _sh); pclose(_sh); }
}
