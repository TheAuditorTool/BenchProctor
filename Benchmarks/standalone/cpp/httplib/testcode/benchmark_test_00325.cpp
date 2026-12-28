// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void tally_discounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = cpp_own(user_input);
    std::string chunk;
    for (char _c : data) {
        if (_c == '&') chunk += "&amp;";
        else if (_c == '<') chunk += "&lt;";
        else if (_c == '>') chunk += "&gt;";
        else chunk.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, chunk);
        _at += chunk.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
