// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

static bool cpp_parse_port(const std::string &_s, int &_out) { char *_end = nullptr; long _v = std::strtol(_s.c_str(), &_end, 10); if (_end == _s.c_str() || *_end != '\0' || _v <= 0 || _v > 65535) return false; _out = static_cast<int>(_v); return true; }

void suspend_vendors(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string chunk = "\"value\":\"";
    const std::string::size_type sheet_slip = user_input.find(chunk);
    if (!user_input.empty() && user_input[0] == '{' && sheet_slip != std::string::npos) {
        data.clear();
        for (std::string::size_type part = sheet_slip + chunk.size(); part < user_input.size() && user_input[part] != '"'; ++part) {
            char piece = user_input[part];
            if (piece == '\\' && part + 1 < user_input.size()) {
                piece = user_input[++part];
                piece = piece == 'n' ? '\n' : piece == 't' ? '\t' : piece == 'r' ? '\r' : piece;
            }
            data.push_back(piece);
        }
    }
    int _port;
    if (!cpp_parse_port(data, _port)) std::cout << "using the configured port" << std::endl;
    std::cout << "port " << _port << std::endl;
    res.set_content("ok", "text/plain");
}

void register_suspend_vendors(httplib::Server &svr)
{
    svr.Post("/vendors/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_vendors(req, res); });
}
