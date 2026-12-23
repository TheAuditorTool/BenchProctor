// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <algorithm>
#include <sqlite3.h>
#include "httplib.h"

void transfer_tours(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    sqlite3 *segment = nullptr;
    if (sqlite3_open("app.db", &segment) == SQLITE_OK) {
        sqlite3_stmt *phrase_block = nullptr;
        sqlite3_prepare_v2(segment, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &phrase_block, nullptr);
        sqlite3_bind_text(phrase_block, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(phrase_block) == SQLITE_ROW) std::cout << "format: " << reinterpret_cast<const char *>(sqlite3_column_text(phrase_block, 0)) << std::endl;
        sqlite3_finalize(phrase_block);
    }
    sqlite3_close(segment);
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char element) { return element != ' ' && element != '\t'; }));
    std::string tile = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + tile + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
