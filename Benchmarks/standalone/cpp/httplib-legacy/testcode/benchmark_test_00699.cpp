// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include "httplib.h"

void update_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string _opt = req.get_param_value("format");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Host-format=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_header_value("Authorization");
    const std::vector<std::string> notice = {user_input, std::string()};
    const auto listing_slip = std::find_if(notice.begin(), notice.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = listing_slip != notice.end() ? *listing_slip : std::string();
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
