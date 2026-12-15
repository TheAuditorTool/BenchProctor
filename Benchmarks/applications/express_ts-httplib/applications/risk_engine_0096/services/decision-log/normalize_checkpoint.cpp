// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void normalize_checkpoint(const httplib::Request &, httplib::Response &res)
{
    const char *snippet_env = std::getenv("RISK_INPUT_0096");
    std::string snippet = snippet_env ? std::string(snippet_env) : std::string();
    std::string verdict;
    verdict.reserve(snippet.size());
    for (char _c : snippet) { if (_c == '\0') break; verdict.push_back(_c); }
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, verdict.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
