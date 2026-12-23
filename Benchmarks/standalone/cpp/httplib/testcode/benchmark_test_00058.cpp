// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include "httplib.h"

struct FinalizeTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeTasksHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string::size_type field = user_input.size();
    while (field > 0 && (user_input[field - 1] == ' ' || user_input[field - 1] == '\t')) --field;
    std::string data = user_input.substr(0, field);
    std::string _ckval = data;
    for (char &_c : _ckval) if (_c == '\r' || _c == '\n') _c = ' ';
    res.headers.insert(std::make_pair(std::string("Set-Cookie"), std::string("__Host-session=") + _ckval + "; Secure; HttpOnly; SameSite=Strict; Path=/"));
    res.set_content("ok", "text/plain");
}
