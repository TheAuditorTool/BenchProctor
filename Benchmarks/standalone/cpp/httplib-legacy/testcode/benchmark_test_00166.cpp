// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void suspend_parcels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    char *_owner = _p;
    _p = nullptr;
    std::memset(_owner, 0, _n + 1);
    delete[] _owner;
    res.set_content("ok", "text/plain");
}

void register_suspend_parcels(httplib::Server &svr)
{
    svr.Post("/parcels/suspend/(.+)", [](const httplib::Request &req, httplib::Response &res) { suspend_parcels(req, res); });
}
