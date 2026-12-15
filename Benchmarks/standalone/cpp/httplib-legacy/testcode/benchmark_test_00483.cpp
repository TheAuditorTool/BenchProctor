// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct UpdatePurchasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UpdatePurchasesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    static const std::regex _schema("^[a-zA-Z0-9 _.%\\-]+$");
    if (data.size() > 256 || !std::regex_match(data, _schema)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    std::cerr << "login attempt user=" << arg << std::endl;
    res.set_content("ok", "text/plain");
}
