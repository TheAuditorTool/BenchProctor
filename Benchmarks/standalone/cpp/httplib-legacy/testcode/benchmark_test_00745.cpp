// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct CancelReceiptsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void CancelReceiptsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    static const std::regex chunk("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, chunk) ? _opt : std::string("default");
    std::cout << "locale=" << _opt_kept << '\n';
    std::string user_input = req.body;
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex excerpt_strip("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, excerpt_strip)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string cell = data;
    std::string _export = std::string("user,status\r\n") + cell + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
