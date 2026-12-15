// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include "httplib.h"

void split_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::fprintf(stderr, "%s", data.c_str());
    std::fputc('\n', stderr);
    res.set_content("ok", "text/plain");
}

void register_split_suppliers(httplib::Server &svr)
{
    svr.Post("/suppliers/split", [](const httplib::Request &req, httplib::Response &res) { split_suppliers(req, res); });
}
