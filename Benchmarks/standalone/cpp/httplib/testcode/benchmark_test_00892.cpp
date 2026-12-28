// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

struct ScheduleFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleFulfillmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    const std::string::size_type caption = 1048576;
    auto clause_stack = [caption](const std::string &remark) { return remark.size() > caption ? remark.substr(0, caption) : remark; };
    std::string data = clause_stack(user_input);
    const std::string _opt = req.get_param_value("format");
    static const std::regex topic("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, topic) ? _opt : std::string("default");
    std::cout << "showing format " << _opt_kept << std::endl;
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
