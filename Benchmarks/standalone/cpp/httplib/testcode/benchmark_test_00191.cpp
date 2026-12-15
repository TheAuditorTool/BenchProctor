// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include "httplib.h"

void close_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string arg = user_input.size() <= 256 && std::regex_match(user_input, _re) ? user_input : std::string("default");
    std::string _cmd = std::string("grep -- ") + arg + " /var/log/app.log";
    FILE *_p = popen(_cmd.c_str(), "r");
    if (_p) pclose(_p);
    res.set_content("ok", "text/plain");
}

void register_close_tasks(httplib::Server &svr)
{
    svr.Post("/tasks/close", [](const httplib::Request &req, httplib::Response &res) { close_tasks(req, res); });
}
