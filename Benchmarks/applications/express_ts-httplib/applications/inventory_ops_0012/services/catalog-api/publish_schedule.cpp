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
#include "httplib.h"

struct Payload { std::string value; };

void publish_schedule(const httplib::Request &, httplib::Response &res)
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
    Payload _pd{phrase};
    std::string backorder = _pd.value;
    std::string restock = backorder.size() <= 256 && std::regex_match(backorder, std::regex("^(config|data|index|schema)$")) ? backorder : std::string("config");
    std::string _path = std::string("/var/app/data/") + restock;
    res.set_file_content(_path);
}
