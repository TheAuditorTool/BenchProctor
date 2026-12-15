// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

void show_carriers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(plain|markdown|html|text)$")) ? user_input : std::string("plain");
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, arg);
        _at += arg.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}

void register_show_carriers(httplib::Server &svr)
{
    svr.Post("/carriers/show", [](const httplib::Request &req, httplib::Response &res) { show_carriers(req, res); });
}
