// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

struct ValueSource { virtual std::string get() const = 0; virtual ~ValueSource() = default; };
struct HeldValue : ValueSource { std::string v; explicit HeldValue(const std::string &s) : v(s) {} std::string get() const override { return v; } };

void validate_policy(const httplib::Request &, httplib::Response &res)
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
    HeldValue _held(passage);
    const ValueSource &_vs = _held;
    std::string heading = _vs.get();
    std::string blurb = std::string("/var/app/data/") + std::filesystem::path(heading).filename().string();
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", blurb, _ec);
    res.set_content("ok", "text/plain");
}
