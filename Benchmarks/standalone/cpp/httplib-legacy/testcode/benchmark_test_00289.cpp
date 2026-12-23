// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

static std::string collect_batch(const std::string &snapshot) { std::string::size_type posting_column = snapshot.find_first_not_of(" \t\r\n"); return posting_column == std::string::npos ? snapshot : snapshot.substr(posting_column); }

void show_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = collect_batch(user_input);
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_show_locations(httplib::Server &svr)
{
    svr.Post("/locations/show", [](const httplib::Request &req, httplib::Response &res) { show_locations(req, res); });
}
