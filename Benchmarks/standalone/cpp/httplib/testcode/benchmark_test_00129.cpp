// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ActivateExpensesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateExpensesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    if (!user_input.empty()) data = user_input;
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
