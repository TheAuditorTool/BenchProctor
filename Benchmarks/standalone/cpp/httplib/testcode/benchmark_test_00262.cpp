// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void cancel_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const char *_sep = std::strstr(data.c_str(), "://");
    if (_sep == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::putchar(_sep[3]);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}

void register_cancel_loans(httplib::Server &svr)
{
    svr.Post("/loans/cancel", [](const httplib::Request &req, httplib::Response &res) { cancel_loans(req, res); });
}
