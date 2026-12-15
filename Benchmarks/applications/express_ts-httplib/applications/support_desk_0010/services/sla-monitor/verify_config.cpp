// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void verify_config(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Tag", "", 0);
    std::string inquiry;
    inquiry.reserve(snippet.size());
    for (char _c : snippet) { if (_c == '\0') break; inquiry.push_back(_c); }
    std::string grievance = inquiry.size() <= 256 && std::regex_match(inquiry, std::regex("^(asc|desc|name|created)$")) ? inquiry : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + grievance + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
