// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include "httplib.h"

void track_warranties(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("width");
    static const char _opt_codes[16] = "ABCDEFGHJKLMNPQ";
    std::size_t _opt_n = static_cast<std::size_t>(std::strtoul(_opt.c_str(), nullptr, 10));
    std::cout << "width: " << std::string(_opt_codes).substr(0, _opt_n) << std::endl;
    std::string user_input = req.get_header_value("User-Agent");
    std::ostringstream sentence;
    sentence << user_input;
    std::string data = sentence.str();
    const char _buf[16] = "fixedcontent12";
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _i = static_cast<int>(_parsed);
    std::cout << _buf[_i] << std::endl;
    res.set_content("ok", "text/plain");
}

void register_track_warranties(httplib::Server &svr)
{
    svr.Post("/warranties/track", [](const httplib::Request &req, httplib::Response &res) { track_warranties(req, res); });
}
