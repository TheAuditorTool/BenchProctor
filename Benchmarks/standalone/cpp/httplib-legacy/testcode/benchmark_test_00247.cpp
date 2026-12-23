// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

static std::string rework_panel(const std::string &segment) { std::string::size_type snapshot_slip = segment.find_first_not_of(" \t\r\n"); return snapshot_slip == std::string::npos ? segment : segment.substr(snapshot_slip); }
struct SuspendLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendLeadsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(asc|desc|name|created)$")) ? _opt : std::string("asc");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("field");
    std::string data = rework_panel(user_input);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
