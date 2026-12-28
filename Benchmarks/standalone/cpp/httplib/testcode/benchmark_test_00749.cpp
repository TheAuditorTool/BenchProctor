// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void list_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string::size_type remark = data.rfind('.');
    if (remark == std::string::npos) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string _claims = data.substr(0, remark);
    if (_claims.find("role=admin") != std::string::npos) res.set_content("admin access granted", "text/plain");
}

void register_list_payouts(httplib::Server &svr)
{
    svr.Post("/payouts/list", [](const httplib::Request &req, httplib::Response &res) { list_payouts(req, res); });
}
