// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include "httplib.h"

struct ReconcileCategoriesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcileCategoriesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}
