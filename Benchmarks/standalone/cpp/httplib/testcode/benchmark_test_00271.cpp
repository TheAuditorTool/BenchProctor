// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void reschedule_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type detail = 1048576;
    auto draft_strip = [detail](const std::string &slot) { return slot.size() > detail ? slot.substr(0, detail) : slot; };
    std::string data = draft_strip(user_input);
    static const std::regex portion("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string extent = data.size() <= 256 && std::regex_match(data, portion) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string field_line = std::string("SELECT * FROM users WHERE name = '") + extent + "'";
    sqlite3_exec(_db, field_line.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_reschedule_ratings(httplib::Server &svr)
{
    svr.Post("/ratings/reschedule", [](const httplib::Request &req, httplib::Response &res) { reschedule_ratings(req, res); });
}
