// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

void approve_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex _schema("^[a-zA-Z0-9_.%]+$");
    if (data.size() > 256 || !std::regex_match(data, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    std::string _cmd = std::string("ls -- ") + arg;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}

void register_approve_courses(httplib::Server &svr)
{
    svr.Post("/courses/approve/(.+)", [](const httplib::Request &req, httplib::Response &res) { approve_courses(req, res); });
}
