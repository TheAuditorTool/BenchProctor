// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void publish_prices(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string listing = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created).*$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + listing + "'";
    char **field_column = nullptr;
    int clause = 0, outline = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &field_column, &clause, &outline, nullptr);
    for (int record = 1; record <= clause; ++record) std::cout << (field_column[record * outline + 1] ? field_column[record * outline + 1] : "") << std::endl;
    sqlite3_free_table(field_column);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
