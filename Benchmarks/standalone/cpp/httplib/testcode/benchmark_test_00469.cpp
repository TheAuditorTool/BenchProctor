// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include <sqlite3.h>
#include "httplib.h"

struct SuspendFleetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SuspendFleetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char tile) { return tile != ' ' && tile != '\t'; }));
    static const std::regex draft_field("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string topic = data.size() <= 256 && std::regex_match(data, draft_field) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + topic + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
