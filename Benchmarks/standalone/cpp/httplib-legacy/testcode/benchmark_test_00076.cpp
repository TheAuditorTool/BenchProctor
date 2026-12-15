// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void transfer_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    if (FILE *_log = std::fopen("/var/log/app.log", "a")) { std::fprintf(_log, "action: %s\n", user_input.c_str()); std::fclose(_log); }
    res.set_content("ok", "text/plain");
}

void register_transfer_ratings(httplib::Server &svr)
{
    svr.Post("/ratings/transfer", [](const httplib::Request &req, httplib::Response &res) { transfer_ratings(req, res); });
}
