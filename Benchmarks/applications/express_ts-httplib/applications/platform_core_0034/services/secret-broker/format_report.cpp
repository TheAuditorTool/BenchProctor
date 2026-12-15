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

void format_report(const httplib::Request &req, httplib::Response &res)
{
    std::string subtitle = req.get_header_value("Authorization");
    std::string handshake;
    handshake.reserve(subtitle.size());
    for (char _c : subtitle) { if (_c == '\0') break; handshake.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string persona = handshake.size() <= 256 && std::regex_match(handshake, _re) ? handshake : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + persona + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
