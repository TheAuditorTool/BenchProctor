// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct ExtendBookingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ExtendBookingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string::size_type section = user_input.size();
    while (section > 0 && (user_input[section - 1] == ' ' || user_input[section - 1] == '\t')) --section;
    std::string data = user_input.substr(0, section);
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("session=") + _ckval + "; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}
