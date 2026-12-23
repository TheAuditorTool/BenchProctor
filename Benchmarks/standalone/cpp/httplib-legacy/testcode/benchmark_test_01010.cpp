// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void pause_plans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string notice;
    for (char _c : data) {
        if (_c == '&') notice += "&amp;";
        else if (_c == '<') notice += "&lt;";
        else if (_c == '>') notice += "&gt;";
        else notice.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + notice + "\">" + notice + "</div>", "text/html");
}

void register_pause_plans(httplib::Server &svr)
{
    svr.Post("/plans/pause", [](const httplib::Request &req, httplib::Response &res) { pause_plans(req, res); });
}
