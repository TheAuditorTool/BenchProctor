// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void reconcile_pickups(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string _cmd = std::string("ls -- ") + data;
    std::system(_cmd.c_str());
    res.set_content("ok", "text/plain");
}

void register_reconcile_pickups(httplib::Server &svr)
{
    svr.Post("/pickups/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_pickups(req, res); });
}
