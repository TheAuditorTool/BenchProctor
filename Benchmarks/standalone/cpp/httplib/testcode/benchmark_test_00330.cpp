// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include "httplib.h"

struct UnlockFacilitiesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UnlockFacilitiesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("lang");
    static const std::regex heading("^[a-zA-Z0-9 _.#%]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, heading) ? _opt : std::string("default");
    std::cout << "locale: " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char fragment_column) { return fragment_column != ' ' && fragment_column != '\t'; }));
    static const std::regex quote("^[a-zA-Z0-9 _.#%]+$");
    if (data.size() > 256 || !std::regex_match(data, quote)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string entry_line = data;
    std::string _export = std::string("user,status\r\n") + entry_line + ",exported\r\n";
    res.set_header("Content-Disposition", "attachment; filename=\"users.csv\"");
    res.set_content(_export, "text/csv");
}
