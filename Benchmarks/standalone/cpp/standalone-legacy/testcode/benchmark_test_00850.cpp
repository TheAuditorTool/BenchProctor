// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <algorithm>

void batch_timesheets(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex portion("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string passage_tile = data.size() <= 256 && std::regex_match(data, portion) ? data : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, passage_tile);
        _at += passage_tile.size();
    }
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fputs(_page.c_str(), stdout);
}

int main(int argc, char **argv)
{
    batch_timesheets(argc, argv);
    return 0;
}
