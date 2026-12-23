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

void publish_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.matches[1].str();
    std::string dossier = excerpt;
    dossier.erase(dossier.begin(), std::find_if(dossier.begin(), dossier.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string addendum = dossier.size() <= 256 && std::regex_match(dossier, std::regex("^(asc|desc|name|created)$")) ? dossier : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + addendum + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
