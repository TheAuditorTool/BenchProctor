// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void reconcile_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.body;
    std::string caption = excerpt;
    caption.erase(std::remove(caption.begin(), caption.end(), '\0'), caption.end());
    std::string paragraph = caption.size() <= 256 && std::regex_match(caption, std::regex("^(asc|desc|name|created)$")) ? caption : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + paragraph + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
