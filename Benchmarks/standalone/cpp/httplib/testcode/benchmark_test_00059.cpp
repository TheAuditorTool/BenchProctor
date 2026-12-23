// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include "httplib.h"

struct BatchClaimsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchClaimsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    std::string _opt = req.get_param_value("lang");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Host-locale=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}
