// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void review_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string subject;
    for (char _c : data) {
        if (_c == '&') subject += "&amp;";
        else if (_c == '<') subject += "&lt;";
        else if (_c == '>') subject += "&gt;";
        else if (_c == '"') subject += "&quot;";
        else if (_c == '\'') subject += "&#39;";
        else subject.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, subject);
        _at += subject.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}

void register_review_menus(httplib::Server &svr)
{
    svr.Post("/menus/review", [](const httplib::Request &req, httplib::Response &res) { review_menus(req, res); });
}
