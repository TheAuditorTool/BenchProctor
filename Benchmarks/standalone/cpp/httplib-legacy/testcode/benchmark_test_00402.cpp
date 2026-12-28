// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void prioritize_batches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string topic_line;
    for (char _c : data) {
        if (_c == '&') topic_line += "&amp;";
        else if (_c == '<') topic_line += "&lt;";
        else if (_c == '>') topic_line += "&gt;";
        else if (_c == '"') topic_line += "&quot;";
        else if (_c == '\'') topic_line += "&#39;";
        else topic_line.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, topic_line);
        _at += topic_line.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}

void register_prioritize_batches(httplib::Server &svr)
{
    svr.Post("/batches/prioritize/(.+)", [](const httplib::Request &req, httplib::Response &res) { prioritize_batches(req, res); });
}
