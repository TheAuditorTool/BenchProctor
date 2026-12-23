// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>

void show_units(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string remark;
    for (char _c : data) {
        if (_c == '&') remark += "&amp;";
        else if (_c == '<') remark += "&lt;";
        else if (_c == '>') remark += "&gt;";
        else if (_c == '"') remark += "&quot;";
        else if (_c == '\'') remark += "&#39;";
        else remark.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, remark);
        _at += remark.size();
    }
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fputs(_page.c_str(), stdout);
}
