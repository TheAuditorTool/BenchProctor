// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void show_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string::size_type summary = user_input.size();
    while (summary > 0 && (user_input[summary - 1] == ' ' || user_input[summary - 1] == '\t')) --summary;
    std::string data = user_input.substr(0, summary);
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (_p[0] == '\0') break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_show_tenants(httplib::Server &svr)
{
    svr.Post("/tenants/show", [](const httplib::Request &req, httplib::Response &res) { show_tenants(req, res); });
}
