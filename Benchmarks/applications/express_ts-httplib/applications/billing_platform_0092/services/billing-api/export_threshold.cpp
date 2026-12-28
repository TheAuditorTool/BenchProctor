// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void export_threshold(const httplib::Request &, httplib::Response &res)
{
    std::string preface;
    sqlite3 *preface_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &preface_db) == SQLITE_OK) {
        sqlite3_stmt *preface_st = nullptr;
        if (sqlite3_prepare_v2(preface_db, "SELECT name FROM users LIMIT 1", -1, &preface_st, nullptr) == SQLITE_OK && sqlite3_step(preface_st) == SQLITE_ROW) {
            const unsigned char *preface_col = sqlite3_column_text(preface_st, 0);
            if (preface_col) preface = reinterpret_cast<const char *>(preface_col);
        }
        sqlite3_finalize(preface_st);
    }
    sqlite3_close(preface_db);
    std::string arrears = preface;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = preface.find(_member);
    if (!preface.empty() && preface[0] == '{' && _member_at != std::string::npos) {
        arrears.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < preface.size() && preface[_pos] != '"'; ++_pos) {
            char _fc = preface[_pos];
            if (_fc == '\\' && _pos + 1 < preface.size()) {
                _fc = preface[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            arrears.push_back(_fc);
        }
    }
    std::string remittance;
    for (char _c : arrears) {
        if (_c == '&') remittance += "&amp;";
        else if (_c == '<') remittance += "&lt;";
        else if (_c == '>') remittance += "&gt;";
        else if (_c == '"') remittance += "&quot;";
        else if (_c == '\'') remittance += "&#39;";
        else remittance.push_back(_c);
    }
    res.set_content(std::string("<div class=\"comment\" data-author=\"") + remittance + "\">" + remittance + "</div>", "text/html");
}
