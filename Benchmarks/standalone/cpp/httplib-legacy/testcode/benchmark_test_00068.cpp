// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <stdexcept>
#include "httplib.h"

void schedule_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest != nullptr ? _rest : "", stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_schedule_contracts(httplib::Server &svr)
{
    svr.Post("/contracts/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_contracts(req, res); });
}
