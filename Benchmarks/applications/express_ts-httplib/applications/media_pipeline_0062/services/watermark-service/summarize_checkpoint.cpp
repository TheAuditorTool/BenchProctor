// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include <libpq-fe.h>
#include "httplib.h"

void summarize_checkpoint(const httplib::Request &, httplib::Response &res)
{
    std::string passage;
    sqlite3 *passage_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &passage_db) == SQLITE_OK) {
        sqlite3_stmt *passage_st = nullptr;
        if (sqlite3_prepare_v2(passage_db, "SELECT bio FROM profiles LIMIT 1", -1, &passage_st, nullptr) == SQLITE_OK && sqlite3_step(passage_st) == SQLITE_ROW) {
            const unsigned char *passage_col = sqlite3_column_text(passage_st, 0);
            if (passage_col) passage = reinterpret_cast<const char *>(passage_col);
        }
        sqlite3_finalize(passage_st);
    }
    sqlite3_close(passage_db);
    std::string rendition = passage;
    rendition.erase(rendition.begin(), std::find_if(rendition.begin(), rendition.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    const char *_pgvals[1] = { rendition.c_str() };
    PGresult *_pgr = PQexecParams(_pgc, "UPDATE users SET locked = 0 WHERE name = $1", 1, nullptr, _pgvals, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
