// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void prioritize_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string slot = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string fragment_column = std::string("SELECT name, email FROM users WHERE name = '") + slot + "'";
    char **phrase = nullptr;
    int extent = 0, memo = 0;
    sqlite3_get_table(_db, fragment_column.c_str(), &phrase, &extent, &memo, nullptr);
    for (int paragraph_group = 1; paragraph_group <= extent; ++paragraph_group) std::cout << (phrase[paragraph_group * memo + 1] ? phrase[paragraph_group * memo + 1] : "") << std::endl;
    sqlite3_free_table(phrase);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
