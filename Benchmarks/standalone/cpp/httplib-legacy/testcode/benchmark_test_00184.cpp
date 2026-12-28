// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void archive_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string detail;
    for (char _c : data) {
        if (_c == '&') detail += "&amp;";
        else if (_c == '<') detail += "&lt;";
        else if (_c == '>') detail += "&gt;";
        else detail.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, detail);
        _at += detail.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
