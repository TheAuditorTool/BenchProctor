// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void pause_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string _opt = req.get_header_value("Referer");
    bool sheet = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char tile_strip : _opt) if (tile_strip == '\\' || static_cast<unsigned char>(tile_strip) <= ' ') sheet = false;
    if (sheet) std::cout << "return address: " << _opt << std::endl;
    bool passage = !user_input.empty() && user_input[0] == '/' && user_input.compare(0, 2, "//") != 0;
    for (char _c : user_input) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') passage = false;
    if (!passage) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string memo = user_input;
    std::string _loc = memo;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    res.status = 302;
    res.set_header("Location", _loc);
    res.set_content("ok", "text/plain");
}
