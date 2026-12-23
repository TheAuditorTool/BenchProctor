// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void render_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("X-Tag", "", 0);
    std::string byline = cpp_own(subject);
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string addendum = byline.size() <= 256 && std::regex_match(byline, _re) ? byline : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + addendum + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
