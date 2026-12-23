// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <regex>
#include <sstream>
#include <fstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void summarize_summary(const httplib::Request &, httplib::Response &res)
{
    std::string memo;
    sqlite3 *memo_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &memo_db) == SQLITE_OK) {
        sqlite3_stmt *memo_st = nullptr;
        if (sqlite3_prepare_v2(memo_db, "SELECT name FROM users LIMIT 1", -1, &memo_st, nullptr) == SQLITE_OK && sqlite3_step(memo_st) == SQLITE_ROW) {
            const unsigned char *memo_col = sqlite3_column_text(memo_st, 0);
            if (memo_col) memo = reinterpret_cast<const char *>(memo_col);
        }
        sqlite3_finalize(memo_st);
    }
    sqlite3_close(memo_db);
    std::string remittance = !memo.empty() ? memo : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string dunning = remittance.size() <= 256 && std::regex_match(remittance, _re) ? remittance : std::string("default");
    std::string _path = std::string("/var/app/data/") + dunning;
    std::ifstream _in(_path);
    if (_in.is_open()) _in.close();
    res.set_content("ok", "text/plain");
}
