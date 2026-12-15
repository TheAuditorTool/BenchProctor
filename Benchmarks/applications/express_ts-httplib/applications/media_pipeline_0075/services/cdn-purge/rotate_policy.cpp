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

void rotate_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.body;
    std::string montage = remark;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = remark.find(_member);
    if (!remark.empty() && remark[0] == '{' && _member_at != std::string::npos) {
        montage.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < remark.size() && remark[_pos] != '"'; ++_pos) {
            char _fc = remark[_pos];
            if (_fc == '\\' && _pos + 1 < remark.size()) {
                _fc = remark[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            montage.push_back(_fc);
        }
    }
    std::string rendition = montage.size() <= 256 && std::regex_match(montage, std::regex("^(asc|desc|name|created)$")) ? montage : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + rendition + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
