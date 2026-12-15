// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void summarize_allocations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    std::cout << _p << std::endl;
    res.set_content("ok", "text/plain");
}

void register_summarize_allocations(httplib::Server &svr)
{
    svr.Post("/allocations/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_allocations(req, res); });
}
