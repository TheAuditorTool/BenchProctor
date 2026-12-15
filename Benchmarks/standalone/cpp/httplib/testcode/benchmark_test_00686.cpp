// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void lock_tenants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    char *_p = new char[user_input.size() + 1];
    std::strcpy(_p, user_input.c_str());
    std::string _out(_p);
    delete[] _p;
    std::cout << _out << std::endl;
    res.set_content("ok", "text/plain");
}

void register_lock_tenants(httplib::Server &svr)
{
    svr.Post("/tenants/lock", [](const httplib::Request &req, httplib::Response &res) { lock_tenants(req, res); });
}
