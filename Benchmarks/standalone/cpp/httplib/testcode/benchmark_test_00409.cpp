// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

void reconcile_stores(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string cell;
    for (char _c : data) {
        if (_c == '&') cell += "&amp;";
        else if (_c == '<') cell += "&lt;";
        else if (_c == '>') cell += "&gt;";
        else cell.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, cell);
        _at += cell.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
