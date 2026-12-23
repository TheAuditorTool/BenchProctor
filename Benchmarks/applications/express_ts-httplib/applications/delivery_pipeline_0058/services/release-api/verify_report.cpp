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

void verify_report(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.form.get_file("file").filename;
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string excerpt = footnote.size() <= 256 && std::regex_match(footnote, _re) ? footnote : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + excerpt + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
