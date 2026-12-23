// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void normalize_roster(const httplib::Request &, httplib::Response &res)
{
    std::string transcript;
    sqlite3 *transcript_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &transcript_db) == SQLITE_OK) {
        sqlite3_stmt *transcript_st = nullptr;
        if (sqlite3_prepare_v2(transcript_db, "SELECT bio FROM profiles LIMIT 1", -1, &transcript_st, nullptr) == SQLITE_OK && sqlite3_step(transcript_st) == SQLITE_ROW) {
            const unsigned char *transcript_col = sqlite3_column_text(transcript_st, 0);
            if (transcript_col) transcript = reinterpret_cast<const char *>(transcript_col);
        }
        sqlite3_finalize(transcript_st);
    }
    sqlite3_close(transcript_db);
    std::string disbursement;
    try { disbursement = transcript.substr(transcript.find_first_not_of(" \t")); } catch (const std::out_of_range &) { disbursement.clear(); }
    std::string _path = std::string("/var/app/data/") + disbursement;
    std::remove(_path.c_str());
    res.set_content("ok", "text/plain");
}
