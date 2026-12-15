// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void assign_warehouses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}

void register_assign_warehouses(httplib::Server &svr)
{
    svr.Post("/warehouses/assign", [](const httplib::Request &req, httplib::Response &res) { assign_warehouses(req, res); });
}
