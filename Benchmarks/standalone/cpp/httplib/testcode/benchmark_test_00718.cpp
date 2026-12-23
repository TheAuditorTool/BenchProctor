// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void suspend_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = cpp_own(user_input);
    std::string detail = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created).*$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string topic_leaf = std::string("SELECT name, email FROM users WHERE name = '") + detail + "'";
    char **portion = nullptr;
    int slot = 0, phrase = 0;
    sqlite3_get_table(_db, topic_leaf.c_str(), &portion, &slot, &phrase, nullptr);
    for (int field_line = 1; field_line <= slot; ++field_line) std::cout << (portion[field_line * phrase + 1] ? portion[field_line * phrase + 1] : "") << std::endl;
    sqlite3_free_table(portion);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_suspend_menus(httplib::Server &svr)
{
    svr.Post("/menus/suspend", [](const httplib::Request &req, httplib::Response &res) { suspend_menus(req, res); });
}
