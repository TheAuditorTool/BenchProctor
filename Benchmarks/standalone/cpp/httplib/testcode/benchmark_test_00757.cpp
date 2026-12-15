// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <stdexcept>
#include "httplib.h"

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }

void rate_inspections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    int _port;
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
    res.set_content("ok", "text/plain");
}

void register_rate_inspections(httplib::Server &svr)
{
    svr.Post("/inspections/rate", [](const httplib::Request &req, httplib::Response &res) { rate_inspections(req, res); });
}
