// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sys/random.h>
#include "httplib.h"

struct ReserveVenuesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveVenuesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("id");
    std::string data = user_input.substr(0, 1048576);
    unsigned char _rnd[16];
    if (getrandom(_rnd, sizeof(_rnd), 0) != static_cast<ssize_t>(sizeof(_rnd))) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    char _hex[33];
    for (int _i = 0; _i < 16; ++_i) std::snprintf(_hex + 2 * _i, 3, "%02x", _rnd[_i]);
    std::cout << "token for " << data << ": " << _hex << std::endl;
    res.set_content("ok", "text/plain");
}
