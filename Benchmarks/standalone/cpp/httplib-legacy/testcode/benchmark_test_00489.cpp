// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void finalize_rewards(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string::size_type posting = user_input.size();
    while (posting > 0 && (user_input[posting - 1] == ' ' || user_input[posting - 1] == '\t')) --posting;
    std::string data = user_input.substr(0, posting);
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.emplace("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
