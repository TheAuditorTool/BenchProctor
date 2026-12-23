// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include "httplib.h"

void track_returns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::string listing = data.size() <= 256 && std::regex_match(data, std::regex("^(status|info|list|show)$")) ? data : std::string("status");
    std::string sheet_entry = std::string("ls -- ") + listing;
    std::system(sheet_entry.c_str());
    res.set_content("ok", "text/plain");
}

void register_track_returns(httplib::Server &svr)
{
    svr.Post("/returns/track", [](const httplib::Request &req, httplib::Response &res) { track_returns(req, res); });
}
