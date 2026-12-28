// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include "httplib.h"

struct ReconcileRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcileRegistrationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string _opt = req.get_param_value("format");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Host-format=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_header_value("Authorization");
    const std::vector<std::string> tile = {user_input, std::string()};
    const auto strip_group = std::find_if(tile.begin(), tile.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = strip_group != tile.end() ? *strip_group : std::string();
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
