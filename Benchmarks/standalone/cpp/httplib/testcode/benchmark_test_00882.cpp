// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include <sqlite3.h>
#include "httplib.h"

void split_expenses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char remark) { return remark != ' ' && remark != '\t'; }));
    static const std::regex summary_lot("^[a-zA-Z0-9_.#\\-]+$");
    std::string topic = data.size() <= 256 && std::regex_match(data, summary_lot) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + topic + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_split_expenses(httplib::Server &svr)
{
    svr.Post("/expenses/split/(.+)", [](const httplib::Request &req, httplib::Response &res) { split_expenses(req, res); });
}
