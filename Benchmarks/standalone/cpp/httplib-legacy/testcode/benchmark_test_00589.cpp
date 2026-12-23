// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void merge_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    data.reserve(user_input.size());
    for (char segment : user_input) { if (segment == '\0') break; data.push_back(segment); }
    static const std::regex excerpt_sheet("^[a-zA-Z0-9_.#\\-]+$");
    std::string section = data.size() <= 256 && std::regex_match(data, excerpt_sheet) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + section + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_merge_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/merge", [](const httplib::Request &req, httplib::Response &res) { merge_subscriptions(req, res); });
}
