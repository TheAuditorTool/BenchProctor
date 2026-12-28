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

void rotate_ledger(const httplib::Request &, httplib::Response &res)
{
    std::string phrase;
    sqlite3 *phrase_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &phrase_db) == SQLITE_OK) {
        sqlite3_stmt *phrase_st = nullptr;
        if (sqlite3_prepare_v2(phrase_db, "SELECT text FROM comments LIMIT 1", -1, &phrase_st, nullptr) == SQLITE_OK && sqlite3_step(phrase_st) == SQLITE_ROW) {
            const unsigned char *phrase_col = sqlite3_column_text(phrase_st, 0);
            if (phrase_col) phrase = reinterpret_cast<const char *>(phrase_col);
        }
        sqlite3_finalize(phrase_st);
    }
    sqlite3_close(phrase_db);
    std::string rendition = !phrase.empty() ? phrase : std::string();
    std::string montage = rendition.size() <= 256 && std::regex_match(rendition, std::regex("^(config|data|index|schema)$")) ? rendition : std::string("config");
    std::string _path = std::string("/var/app/data/") + montage;
    std::rename("/var/app/staging/upload.part", _path.c_str());
    res.set_content("ok", "text/plain");
}
