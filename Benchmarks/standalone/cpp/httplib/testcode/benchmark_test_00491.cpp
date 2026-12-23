// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }
struct TransferStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TransferStoresHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = cpp_own(user_input);
    std::string slot = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created).*$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string posting_piece = std::string("SELECT * FROM users WHERE name = '") + slot + "'";
    sqlite3_stmt *memo = nullptr;
    sqlite3_prepare_v2(_db, posting_piece.c_str(), -1, &memo, nullptr);
    sqlite3_step(memo);
    sqlite3_finalize(memo);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
