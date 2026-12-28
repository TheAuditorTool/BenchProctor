// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void pause_drivers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string _opt = req.get_header_value("Referer");
    bool memo = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char fragment_slip : _opt) if (fragment_slip == '\\' || static_cast<unsigned char>(fragment_slip) <= ' ') memo = false;
    if (memo) std::cout << "return address: " << _opt << std::endl;
    std::string _loc = user_input;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}

void register_pause_drivers(httplib::Server &svr)
{
    svr.Post("/drivers/pause", [](const httplib::Request &req, httplib::Response &res) { pause_drivers(req, res); });
}
