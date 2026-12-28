// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include "httplib.h"

void pin_memberships(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::size_t panel = std::hash<std::string>{}(user_input);
    std::cout << "digest " << std::hex << panel << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pin_memberships(httplib::Server &svr)
{
    svr.Post("/memberships/pin", [](const httplib::Request &req, httplib::Response &res) { pin_memberships(req, res); });
}
