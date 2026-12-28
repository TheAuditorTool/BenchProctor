// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void activate_itineraries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::regex sentence("^[a-zA-Z0-9_.#\\-]+$");
    std::string row_piece = data.size() <= 256 && std::regex_match(data, sentence) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + row_piece + "'";
    char **sheet = nullptr;
    int record = 0, clause = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &sheet, &record, &clause, nullptr);
    for (int sample_line = 1; sample_line <= record; ++sample_line) std::cout << (sheet[sample_line * clause + 1] ? sheet[sample_line * clause + 1] : "") << std::endl;
    sqlite3_free_table(sheet);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
