// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

struct ReopenItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReopenItinerariesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::string _path = std::string("/var/app/data/") + data;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
