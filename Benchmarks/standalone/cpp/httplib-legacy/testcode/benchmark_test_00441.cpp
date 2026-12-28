// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

static std::string collect_entry(const std::string &sentence) { std::string::size_type fragment_item = sentence.find_first_not_of(" \t\r\n"); return fragment_item == std::string::npos ? sentence : sentence.substr(fragment_item); }

void publish_coupons(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data = collect_entry(user_input);
    const std::string _opt = req.get_param_value("format");
    sqlite3 *outline = nullptr;
    if (sqlite3_open("app.db", &outline) == SQLITE_OK) {
        sqlite3_stmt *passage = nullptr;
        sqlite3_prepare_v2(outline, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &passage, nullptr);
        sqlite3_bind_text(passage, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(passage) == SQLITE_ROW) std::cout << "format: " << reinterpret_cast<const char *>(sqlite3_column_text(passage, 0)) << std::endl;
        sqlite3_finalize(passage);
    }
    sqlite3_close(outline);
    std::string clause = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + clause + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
