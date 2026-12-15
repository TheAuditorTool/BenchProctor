// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct PriceDispatchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void PriceDispatchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
    res.set_content("ok", "text/plain");
}
