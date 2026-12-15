// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <fstream>
#include <regex>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void approve_workorders(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = cpp_own(user_input);
    static const std::regex _schema("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    std::ofstream _csv("/var/app/data/export.csv", std::ios::app);
    _csv << "user," << arg << ",exported" << std::endl;
    res.set_content("ok", "text/plain");
}

void register_approve_workorders(httplib::Server &svr)
{
    svr.Post("/workorders/approve", [](const httplib::Request &req, httplib::Response &res) { approve_workorders(req, res); });
}
