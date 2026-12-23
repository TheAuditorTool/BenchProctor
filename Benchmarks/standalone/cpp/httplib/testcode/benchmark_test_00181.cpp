// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct PublishMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PublishMilestonesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::string::size_type content = 1048576;
    auto note_card = [content](const std::string &paragraph) { return paragraph.size() > content ? paragraph.substr(0, content) : paragraph; };
    std::string data = note_card(user_input);
    std::string passage;
    for (char _c : data) {
        if (_c == '&') passage += "&amp;";
        else if (_c == '<') passage += "&lt;";
        else if (_c == '>') passage += "&gt;";
        else passage.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, passage);
        _at += passage.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
