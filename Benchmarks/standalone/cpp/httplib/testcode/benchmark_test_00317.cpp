// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

struct ReconcileBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReconcileBranchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex memo("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, memo) ? _opt : std::string("default");
    std::cout << "client: " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data;
    if (!user_input.empty()) data = user_input;
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string outline_block = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_exec(_db, outline_block.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
