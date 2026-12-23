// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void export_index(const httplib::Request &, httplib::Response &res)
{
    std::string preface;
    sqlite3 *preface_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &preface_db) == SQLITE_OK) {
        sqlite3_stmt *preface_st = nullptr;
        if (sqlite3_prepare_v2(preface_db, "SELECT name FROM users LIMIT 1", -1, &preface_st, nullptr) == SQLITE_OK && sqlite3_step(preface_st) == SQLITE_ROW) {
            const unsigned char *preface_col = sqlite3_column_text(preface_st, 0);
            if (preface_col) preface = reinterpret_cast<const char *>(preface_col);
        }
        sqlite3_finalize(preface_st);
    }
    sqlite3_close(preface_db);
    std::string bulletin = !preface.empty() ? preface : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string notice = bulletin.size() <= 256 && std::regex_match(bulletin, _re) ? bulletin : std::string("default");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + notice + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
