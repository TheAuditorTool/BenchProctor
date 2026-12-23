// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void summarize_ledger(const httplib::Request &req, httplib::Response &res)
{
    std::string transcript = req.get_header_value("X-Forwarded-Host");
    std::string disbursement;
    disbursement.reserve(transcript.size());
    for (char _c : transcript) { if (_c == '\0') break; disbursement.push_back(_c); }
    std::string remittance = disbursement.size() <= 256 && std::regex_match(disbursement, std::regex("^(asc|desc|name|created)$")) ? disbursement : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + remittance + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
