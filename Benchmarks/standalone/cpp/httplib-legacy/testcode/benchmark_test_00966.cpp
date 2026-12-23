// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include <sqlite3.h>
#include "httplib.h"

void duplicate_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char remark) { return remark != ' ' && remark != '\t'; }));
    std::string slot_card = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + slot_card + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
