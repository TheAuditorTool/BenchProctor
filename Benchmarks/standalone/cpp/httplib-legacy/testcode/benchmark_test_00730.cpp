// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void summarize_lessons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string outline;
    for (char _c : data) {
        if (_c == '&') outline += "&amp;";
        else if (_c == '<') outline += "&lt;";
        else if (_c == '>') outline += "&gt;";
        else if (_c == '"') outline += "&quot;";
        else if (_c == '\'') outline += "&#39;";
        else outline.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, outline);
        _at += outline.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
