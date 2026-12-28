// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <numeric>
#include <iterator>
#include <climits>
#include <sqlite3.h>
#include "httplib.h"

void publish_digest(const httplib::Request &, httplib::Response &res)
{
    std::string summary;
    sqlite3 *summary_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &summary_db) == SQLITE_OK) {
        sqlite3_stmt *summary_st = nullptr;
        if (sqlite3_prepare_v2(summary_db, "SELECT name FROM users LIMIT 1", -1, &summary_st, nullptr) == SQLITE_OK && sqlite3_step(summary_st) == SQLITE_ROW) {
            const unsigned char *summary_col = sqlite3_column_text(summary_st, 0);
            if (summary_col) summary = reinterpret_cast<const char *>(summary_col);
        }
        sqlite3_finalize(summary_st);
    }
    sqlite3_close(summary_db);
    std::vector<std::string> _items;
    for (std::string::size_type _from = 0, _to = 0; _to != std::string::npos; _from = _to + 1) { _to = summary.find(',', _from); _items.push_back(summary.substr(_from, _to == std::string::npos ? std::string::npos : _to - _from)); }
    std::transform(_items.begin(), _items.end(), _items.begin(), [](std::string _piece) { _piece.erase(0, _piece.find_first_not_of(" \t")); _piece.erase(_piece.find_last_not_of(" \t") + 1); return _piece; });
    std::string grievance = std::accumulate(std::next(_items.begin()), _items.end(), _items.front(), [](const std::string &_a, const std::string &_b) { return _a + "," + _b; });
    std::string _joined = std::string("/var/app/data/") + grievance;
    char _resolved[PATH_MAX];
    if (!realpath(_joined.c_str(), _resolved)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    if (std::string(_resolved).rfind("/var/app/data/", 0) != 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string inquiry = _resolved;
    std::remove(inquiry.c_str());
    res.set_content("ok", "text/plain");
}
