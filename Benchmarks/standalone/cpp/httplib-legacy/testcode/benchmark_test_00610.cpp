// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include "httplib.h"

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }

void plan_credits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    if (!user_input.empty()) data = user_input;
    int _port;
    std::memset(&_port, 0, sizeof(_port));
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
    res.set_content("ok", "text/plain");
}

void register_plan_credits(httplib::Server &svr)
{
    svr.Post("/credits/plan", [](const httplib::Request &req, httplib::Response &res) { plan_credits(req, res); });
}
