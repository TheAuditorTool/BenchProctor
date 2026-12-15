// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include "httplib.h"

void settle_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = !user_input.empty() ? user_input : std::string();
    size_t _n = data.size();
    char *_p = new char[_n + 1];
    std::memcpy(_p, data.c_str(), _n + 1);
    std::cout << _p << std::endl;
    do {
        if (_n == 0) break;
        std::memset(_p, 0, _n + 1);
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}

void register_settle_surveys(httplib::Server &svr)
{
    svr.Post("/surveys/settle/(.+)", [](const httplib::Request &req, httplib::Response &res) { settle_surveys(req, res); });
}
