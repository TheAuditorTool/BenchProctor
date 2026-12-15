// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include "httplib.h"

void reopen_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::printf(data.c_str());
    std::printf("\n");
    res.set_content("ok", "text/plain");
}

void register_reopen_tickets(httplib::Server &svr)
{
    svr.Post("/tickets/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_tickets(req, res); });
}
