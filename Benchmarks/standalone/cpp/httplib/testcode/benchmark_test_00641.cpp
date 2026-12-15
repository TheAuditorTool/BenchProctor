// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

void estimate_dispatches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    char *_parts[2];
    _parts[0] = new char[data.size() + 1];
    std::strcpy(_parts[0], data.c_str());
    _parts[1] = std::strchr(_parts[0], ';') != nullptr ? _parts[0] : nullptr;
    std::cout << _parts[0] << std::endl;
    for (int _k = 0; _k < 2; _k++) delete[] _parts[_k];
    res.set_content("ok", "text/plain");
}

void register_estimate_dispatches(httplib::Server &svr)
{
    svr.Post("/dispatches/estimate/(.+)", [](const httplib::Request &req, httplib::Response &res) { estimate_dispatches(req, res); });
}
