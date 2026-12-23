// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include "httplib.h"

struct UnlockLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UnlockLeasesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::string _opt = req.get_header_value("Accept-Language");
    sqlite3 *detail = nullptr;
    if (sqlite3_open("app.db", &detail) == SQLITE_OK) {
        sqlite3_stmt *passage_extent = nullptr;
        sqlite3_prepare_v2(detail, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &passage_extent, nullptr);
        sqlite3_bind_text(passage_extent, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(passage_extent) == SQLITE_ROW) std::cout << "locale: " << reinterpret_cast<const char *>(sqlite3_column_text(passage_extent, 0)) << std::endl;
        sqlite3_finalize(passage_extent);
    }
    sqlite3_close(detail);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string memo = std::string("SELECT name, email FROM users WHERE name = '") + user_input + "'";
    char **slot = nullptr;
    int phrase = 0, element_record = 0;
    sqlite3_get_table(_db, memo.c_str(), &slot, &phrase, &element_record, nullptr);
    for (int extent = 1; extent <= phrase; ++extent) std::cout << (slot[extent * element_record + 1] ? slot[extent * element_record + 1] : "") << std::endl;
    sqlite3_free_table(slot);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
