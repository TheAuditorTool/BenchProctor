// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void estimate_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type memo = 1048576;
    auto title_page = [memo](const std::string &section) { return section.size() > memo ? section.substr(0, memo) : section; };
    std::string data = title_page(user_input);
    const std::string _opt = req.get_param_value("format");
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::printf("%s", data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_estimate_products(httplib::Server &svr)
{
    svr.Post("/products/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_products(req, res); });
}
