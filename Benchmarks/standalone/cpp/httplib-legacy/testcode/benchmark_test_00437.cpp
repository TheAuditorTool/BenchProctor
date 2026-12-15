// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include "httplib.h"

void pause_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input.substr(0, 1048576);
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    const std::string _content(_buf);
    if (static_cast<std::size_t>(_i) < _content.size()) std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_pause_units(httplib::Server &svr)
{
    svr.Post("/units/pause", [](const httplib::Request &req, httplib::Response &res) { pause_units(req, res); });
}
