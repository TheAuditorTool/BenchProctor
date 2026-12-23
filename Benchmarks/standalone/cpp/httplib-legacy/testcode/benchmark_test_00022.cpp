// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void restore_rentals(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::string data = user_input.substr(0, 1048576);
    char *_dst = new char[16];
    std::string::size_type _k = 0;
    for (; _k < data.size(); ++_k) _dst[_k] = data[_k];
    _dst[_k] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_restore_rentals(httplib::Server &svr)
{
    svr.Post("/rentals/restore", [](const httplib::Request &req, httplib::Response &res) { restore_rentals(req, res); });
}
