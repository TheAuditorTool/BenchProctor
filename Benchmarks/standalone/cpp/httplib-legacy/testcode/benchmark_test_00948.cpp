// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void close_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = !user_input.empty() ? user_input : std::string();
    char _msg[256];
    std::snprintf(_msg, sizeof(_msg), data.c_str());
    std::puts(_msg);
    res.set_content("ok", "text/plain");
}
