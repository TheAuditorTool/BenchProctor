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

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void fetch_batch(const httplib::Request &, httplib::Response &res)
{
    std::string citation;
    sqlite3 *citation_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &citation_db) == SQLITE_OK) {
        sqlite3_stmt *citation_st = nullptr;
        if (sqlite3_prepare_v2(citation_db, "SELECT bio FROM profiles LIMIT 1", -1, &citation_st, nullptr) == SQLITE_OK && sqlite3_step(citation_st) == SQLITE_ROW) {
            const unsigned char *citation_col = sqlite3_column_text(citation_st, 0);
            if (citation_col) citation = reinterpret_cast<const char *>(citation_col);
        }
        sqlite3_finalize(citation_st);
    }
    sqlite3_close(citation_db);
    std::string persona = cpp_own(citation);
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string passage = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    std::string _path = std::string("/var/app/data/") + passage;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
