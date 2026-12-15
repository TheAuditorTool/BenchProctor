// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void close_transfers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size(); ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_close_transfers(httplib::Server &svr)
{
    svr.Post("/transfers/close/(.+)", [](const httplib::Request &req, httplib::Response &res) { close_transfers(req, res); });
}
