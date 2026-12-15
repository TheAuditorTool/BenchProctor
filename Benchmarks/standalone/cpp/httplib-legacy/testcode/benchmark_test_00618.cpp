// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct CancelForecastsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CancelForecastsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Origin");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string::size_type _sig = data.rfind('.');
    if (_sig == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, _sig);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}
