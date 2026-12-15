// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void estimate_wishlists(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}

void register_estimate_wishlists(httplib::Server &svr)
{
    svr.Post("/wishlists/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_wishlists(req, res); });
}
