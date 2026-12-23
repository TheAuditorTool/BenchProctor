// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

void update_refunds(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(asc|desc|name|created)$")) ? _opt : std::string("asc");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    std::string user_input = req.matches[1].str();
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string memo = std::string("SELECT * FROM users WHERE name = '") + user_input + "'";
    sqlite3_exec(_db, memo.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_update_refunds(httplib::Server &svr)
{
    svr.Post("/refunds/update/(.+)", [](const httplib::Request &req, httplib::Response &res) { update_refunds(req, res); });
}
