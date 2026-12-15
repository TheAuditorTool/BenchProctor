// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void create_packages(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = !user_input.empty() ? user_input : std::string();
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_create_packages(httplib::Server &svr)
{
    svr.Post("/packages/create", [](const httplib::Request &req, httplib::Response &res) { create_packages(req, res); });
}
