// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

struct SubmitItinerariesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitItinerariesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::string caption = std::string("ls -- ") + data;
    std::system(caption.c_str());
    res.set_content("ok", "text/plain");
}
