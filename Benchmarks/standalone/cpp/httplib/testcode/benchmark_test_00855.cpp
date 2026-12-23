// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void notify_agreements(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::string::size_type passage = 1048576;
    auto content_stack = [passage](const std::string &content) { return content.size() > passage ? content.substr(0, passage) : content; };
    std::string data = content_stack(user_input);
    std::string fragment;
    for (char _c : data) {
        if (_c == '&') fragment += "&amp;";
        else if (_c == '<') fragment += "&lt;";
        else if (_c == '>') fragment += "&gt;";
        else if (_c == '"') fragment += "&quot;";
        else if (_c == '\'') fragment += "&#39;";
        else fragment.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, fragment);
        _at += fragment.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
