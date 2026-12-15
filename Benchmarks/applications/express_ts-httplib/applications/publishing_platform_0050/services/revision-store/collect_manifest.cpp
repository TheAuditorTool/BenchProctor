// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void collect_manifest(const httplib::Request &, httplib::Response &res)
{
    std::string synopsis;
    sqlite3 *synopsis_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &synopsis_db) == SQLITE_OK) {
        sqlite3_stmt *synopsis_st = nullptr;
        if (sqlite3_prepare_v2(synopsis_db, "SELECT name FROM users LIMIT 1", -1, &synopsis_st, nullptr) == SQLITE_OK && sqlite3_step(synopsis_st) == SQLITE_ROW) {
            const unsigned char *synopsis_col = sqlite3_column_text(synopsis_st, 0);
            if (synopsis_col) synopsis = reinterpret_cast<const char *>(synopsis_col);
        }
        sqlite3_finalize(synopsis_st);
    }
    sqlite3_close(synopsis_db);
    std::string byline = synopsis;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = synopsis.find(_member);
    if (!synopsis.empty() && synopsis[0] == '{' && _member_at != std::string::npos) {
        byline.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < synopsis.size() && synopsis[_pos] != '"'; ++_pos) {
            char _fc = synopsis[_pos];
            if (_fc == '\\' && _pos + 1 < synopsis.size()) {
                _fc = synopsis[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            byline.push_back(_fc);
        }
    }
    std::string addendum;
    for (char _c : byline) {
        if (_c == '&') addendum += "&amp;";
        else if (_c == '<') addendum += "&lt;";
        else if (_c == '>') addendum += "&gt;";
        else if (_c == '"') addendum += "&quot;";
        else if (_c == '\'') addendum += "&#39;";
        else addendum.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, addendum);
        _at += addendum.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
