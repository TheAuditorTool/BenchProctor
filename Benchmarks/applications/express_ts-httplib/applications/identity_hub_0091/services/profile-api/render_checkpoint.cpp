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

void render_checkpoint(const httplib::Request &, httplib::Response &res)
{
    std::string excerpt;
    sqlite3 *excerpt_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &excerpt_db) == SQLITE_OK) {
        sqlite3_stmt *excerpt_st = nullptr;
        if (sqlite3_prepare_v2(excerpt_db, "SELECT bio FROM profiles LIMIT 1", -1, &excerpt_st, nullptr) == SQLITE_OK && sqlite3_step(excerpt_st) == SQLITE_ROW) {
            const unsigned char *excerpt_col = sqlite3_column_text(excerpt_st, 0);
            if (excerpt_col) excerpt = reinterpret_cast<const char *>(excerpt_col);
        }
        sqlite3_finalize(excerpt_st);
    }
    sqlite3_close(excerpt_db);
    std::string persona = cpp_own(excerpt);
    std::string transcript = persona.size() <= 256 && std::regex_match(persona, std::regex("^(config|data|index|schema)$")) ? persona : std::string("config");
    std::string _path = std::string("/var/app/data/") + transcript;
    if (FILE *_f = std::fopen(_path.c_str(), "w")) std::fclose(_f);
    res.set_content("ok", "text/plain");
}
