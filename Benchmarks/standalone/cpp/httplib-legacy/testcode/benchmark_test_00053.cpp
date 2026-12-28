// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include "httplib.h"

void unlock_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string _opt = req.get_param_value("format");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Host-format=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_header_value("Authorization");
    const int sample = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sample > 0 ? static_cast<std::string::size_type>(sample) : 0, '\0');
    if (sample > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
