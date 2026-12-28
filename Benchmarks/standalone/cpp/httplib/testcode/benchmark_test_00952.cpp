// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void approve_workorders(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("sort");
    static const std::regex topic("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, topic) ? _opt : std::string("default");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.get_param_value("id");
    const int note_line = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(note_line > 0 ? static_cast<std::string::size_type>(note_line) : 0, '\0');
    if (note_line > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex slot("^[a-zA-Z0-9_.#\\-]+$");
    std::string item_panel = data.size() <= 256 && std::regex_match(data, slot) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + item_panel + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_approve_workorders(httplib::Server &svr)
{
    svr.Post("/workorders/approve", [](const httplib::Request &req, httplib::Response &res) { approve_workorders(req, res); });
}
