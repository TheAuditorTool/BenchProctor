// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void reschedule_trainings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex _re("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, arg);
        _at += arg.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}

void register_reschedule_trainings(httplib::Server &svr)
{
    svr.Post("/trainings/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_trainings(req, res); });
}
