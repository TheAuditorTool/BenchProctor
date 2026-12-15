// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

struct Payload { std::string value; };

void create_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("User-Agent");
    Payload _pd{user_input};
    std::string data = _pd.value;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    if (std::strchr(_p, ';') != nullptr) delete[] _p;
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_create_carts(httplib::Server &svr)
{
    svr.Post("/carts/create", [](const httplib::Request &req, httplib::Response &res) { create_carts(req, res); });
}
