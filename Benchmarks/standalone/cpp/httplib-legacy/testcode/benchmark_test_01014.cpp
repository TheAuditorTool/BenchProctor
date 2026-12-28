// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

void cancel_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string _opt = req.get_header_value("X-Client-Id");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "__Secure-client=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type tile = 1048576;
    auto note_stack = [tile](const std::string &summary) { return summary.size() > tile ? summary.substr(0, tile) : summary; };
    std::string data = note_stack(user_input);
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
