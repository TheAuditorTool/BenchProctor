// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void annotate_ledger(const httplib::Request &, httplib::Response &res)
{
    std::string excerpt;
    sqlite3 *excerpt_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &excerpt_db) == SQLITE_OK) {
        sqlite3_stmt *excerpt_st = nullptr;
        if (sqlite3_prepare_v2(excerpt_db, "SELECT text FROM comments LIMIT 1", -1, &excerpt_st, nullptr) == SQLITE_OK && sqlite3_step(excerpt_st) == SQLITE_ROW) {
            const unsigned char *excerpt_col = sqlite3_column_text(excerpt_st, 0);
            if (excerpt_col) excerpt = reinterpret_cast<const char *>(excerpt_col);
        }
        sqlite3_finalize(excerpt_st);
    }
    sqlite3_close(excerpt_db);
    const int _len = std::snprintf(nullptr, 0, "%s", excerpt.c_str());
    std::string summary(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&summary[0], summary.size() + 1, "%s", excerpt.c_str());
    std::string quotation;
    for (char _c : summary) {
        if (_c == '&') quotation += "&amp;";
        else if (_c == '<') quotation += "&lt;";
        else if (_c == '>') quotation += "&gt;";
        else if (_c == '"') quotation += "&quot;";
        else if (_c == '\'') quotation += "&#39;";
        else quotation.push_back(_c);
    }
    std::string _page = "<section class=\"profile\" title=\"{{name}}\"><h2>{{name}}</h2></section>";
    std::string::size_type _at = 0;
    while ((_at = _page.find("{{name}}", _at)) != std::string::npos) {
        _page.replace(_at, 8, quotation);
        _at += quotation.size();
    }
    res.set_header("Content-Type", "text/html");
    res.body = _page;
}
