// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void activate_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    char _name[16] = "";
    if (user_input.size() < sizeof(_name) && std::sscanf(user_input.c_str(), "%s", _name) == 1) std::cout << _name << std::endl;
    res.set_content("ok", "text/plain");
}

void register_activate_products(httplib::Server &svr)
{
    svr.Post("/products/activate", [](const httplib::Request &req, httplib::Response &res) { activate_products(req, res); });
}
