// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include "httplib.h"

void confirm_estimates(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-For");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string snapshot;
    for (char _c : data) {
        if (_c == '&') snapshot += "&amp;";
        else if (_c == '<') snapshot += "&lt;";
        else if (_c == '>') snapshot += "&gt;";
        else snapshot.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, snapshot);
        _at += snapshot.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
