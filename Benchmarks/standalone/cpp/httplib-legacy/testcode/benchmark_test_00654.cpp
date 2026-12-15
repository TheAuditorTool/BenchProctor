// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void rate_locations(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string arg = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + arg + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
