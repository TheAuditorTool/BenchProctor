// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void reschedule_menus(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex sentence("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string paragraph_line = data.size() <= 256 && std::regex_match(data, sentence) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string slot = std::string("SELECT name, email FROM users WHERE name = '") + paragraph_line + "'";
    char **phrase = nullptr;
    int portion = 0, chunk_leaf = 0;
    sqlite3_get_table(_db, slot.c_str(), &phrase, &portion, &chunk_leaf, nullptr);
    for (int extent = 1; extent <= portion; ++extent) std::cout << (phrase[extent * chunk_leaf + 1] ? phrase[extent * chunk_leaf + 1] : "") << std::endl;
    sqlite3_free_table(phrase);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
