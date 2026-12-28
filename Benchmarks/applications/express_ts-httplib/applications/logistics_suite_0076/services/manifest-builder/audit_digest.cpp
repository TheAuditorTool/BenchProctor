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

void audit_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string preface = req.get_header_value("X-Forwarded-Host");
    std::string consignment = preface;
    consignment.erase(std::remove(consignment.begin(), consignment.end(), '\0'), consignment.end());
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string parcel = consignment.size() <= 256 && std::regex_match(consignment, _re) ? consignment : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + parcel + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
