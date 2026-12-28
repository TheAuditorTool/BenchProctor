// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include "httplib.h"

void notify_expenses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string::size_type posting = user_input.size();
    while (posting > 0 && (user_input[posting - 1] == ' ' || user_input[posting - 1] == '\t')) --posting;
    std::string data = user_input.substr(0, posting);
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest != nullptr ? _rest : "", stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_notify_expenses(httplib::Server &svr)
{
    svr.Post("/expenses/notify", [](const httplib::Request &req, httplib::Response &res) { notify_expenses(req, res); });
}
