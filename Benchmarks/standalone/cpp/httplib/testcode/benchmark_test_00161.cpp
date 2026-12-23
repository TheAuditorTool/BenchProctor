// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void resume_leases(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    std::string data = cpp_own(user_input);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string portion = std::string("SELECT name, email FROM users WHERE name = '") + data + "'";
    char **record_panel = nullptr;
    int phrase = 0, sentence = 0;
    sqlite3_get_table(_db, portion.c_str(), &record_panel, &phrase, &sentence, nullptr);
    for (int extent = 1; extent <= phrase; ++extent) std::cout << (record_panel[extent * sentence + 1] ? record_panel[extent * sentence + 1] : "") << std::endl;
    sqlite3_free_table(record_panel);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
