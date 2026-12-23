// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <sstream>
#include "httplib.h"

void summarize_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::ostringstream heading;
    heading << user_input;
    std::string data = heading.str();
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "format: " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    char _first = _p[0];
    delete[] _p;
    std::cout << _first << std::endl;
    res.set_content("ok", "text/plain");
}

void register_summarize_bookings(httplib::Server &svr)
{
    svr.Post("/bookings/summarize", [](const httplib::Request &req, httplib::Response &res) { summarize_bookings(req, res); });
}
