// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void close_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string record = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + record + "'";
    char **title_batch = nullptr;
    int sentence = 0, sheet = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &title_batch, &sentence, &sheet, nullptr);
    for (int column_group = 1; column_group <= sentence; ++column_group) std::cout << (title_batch[column_group * sheet + 1] ? title_batch[column_group * sheet + 1] : "") << std::endl;
    sqlite3_free_table(title_batch);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
