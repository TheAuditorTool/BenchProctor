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

void merge_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_header_value("Accept");
    std::string grievance = wording;
    grievance.erase(std::remove(grievance.begin(), grievance.end(), '\0'), grievance.end());
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string inquiry = grievance.size() <= 256 && std::regex_match(grievance, _re) ? grievance : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + inquiry + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
