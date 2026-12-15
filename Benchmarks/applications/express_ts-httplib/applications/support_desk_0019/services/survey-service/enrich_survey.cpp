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
#include <libpq-fe.h>
#include "httplib.h"

void enrich_survey(const httplib::Request &, httplib::Response &res)
{
    std::string note;
    sqlite3 *note_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &note_db) == SQLITE_OK) {
        sqlite3_stmt *note_st = nullptr;
        if (sqlite3_prepare_v2(note_db, "SELECT name FROM users LIMIT 1", -1, &note_st, nullptr) == SQLITE_OK && sqlite3_step(note_st) == SQLITE_ROW) {
            const unsigned char *note_col = sqlite3_column_text(note_st, 0);
            if (note_col) note = reinterpret_cast<const char *>(note_col);
        }
        sqlite3_finalize(note_st);
    }
    sqlite3_close(note_db);
    std::string grievance = !note.empty() ? note : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string inquiry = grievance.size() <= 256 && std::regex_match(grievance, _re) ? grievance : std::string("default");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + inquiry + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
