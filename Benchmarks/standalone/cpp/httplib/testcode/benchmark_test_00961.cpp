// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct ChronicleEntry { std::string quote; };

void reopen_clinics(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Origin");
    ChronicleEntry sentence_record{user_input};
    std::string data = sentence_record.quote;
    std::string _opt = req.get_header_value("Accept-Language");
    for (char &_opt_c : _opt) if (_opt_c == '\r' || _opt_c == '\n' || _opt_c == ';') _opt_c = ' ';
    res.set_header("Set-Cookie", "locale=" + _opt + "; Secure; HttpOnly; SameSite=Strict; Path=/");
    std::string _ckval = data;
    res.set_header("Set-Cookie", std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/");
    res.set_content("ok", "text/plain");
}
