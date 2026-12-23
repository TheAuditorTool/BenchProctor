// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

static std::string regroup_panel(const std::string &cell) { std::string::size_type caption_block = cell.find_first_not_of(" \t\r\n"); return caption_block == std::string::npos ? cell : cell.substr(caption_block); }

void show_projects(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Referer");
    std::string data = regroup_panel(user_input);
    static const std::regex tile("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string piece = data.size() <= 256 && std::regex_match(data, tile) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + piece + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
