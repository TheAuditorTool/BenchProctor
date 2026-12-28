// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

struct ScheduleTasksHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ScheduleTasksHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    for (std::string::size_type slot = 0; slot < user_input.size(); ++slot) {
        if (user_input[slot] == '%' && slot + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(slot + 1, 2).c_str(), nullptr, 16));
            slot += 2;
        } else { data.push_back(user_input[slot]); }
    }
    static const std::regex caption_field("^[a-zA-Z0-9_.#\\-]+$");
    std::string caption = data.size() <= 256 && std::regex_match(data, caption_field) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + caption + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
