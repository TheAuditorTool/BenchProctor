// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unistd.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void enrich_caption(const httplib::Request &, httplib::Response &res)
{
    std::string snippet;
    sqlite3 *snippet_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &snippet_db) == SQLITE_OK) {
        sqlite3_stmt *snippet_st = nullptr;
        if (sqlite3_prepare_v2(snippet_db, "SELECT name FROM users LIMIT 1", -1, &snippet_st, nullptr) == SQLITE_OK && sqlite3_step(snippet_st) == SQLITE_ROW) {
            const unsigned char *snippet_col = sqlite3_column_text(snippet_st, 0);
            if (snippet_col) snippet = reinterpret_cast<const char *>(snippet_col);
        }
        sqlite3_finalize(snippet_st);
    }
    sqlite3_close(snippet_db);
    std::string montage = snippet;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = snippet.find(_member);
    if (!snippet.empty() && snippet[0] == '{' && _member_at != std::string::npos) {
        montage.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < snippet.size() && snippet[_pos] != '"'; ++_pos) {
            char _fc = snippet[_pos];
            if (_fc == '\\' && _pos + 1 < snippet.size()) {
                _fc = snippet[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            montage.push_back(_fc);
        }
    }
    std::string rendition;
    for (char _c : montage) {
        if (_c == '&') rendition += "&amp;";
        else if (_c == '<') rendition += "&lt;";
        else if (_c == '>') rendition += "&gt;";
        else if (_c == '"') rendition += "&quot;";
        else if (_c == '\'') rendition += "&#39;";
        else rendition.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + rendition + "\">" + rendition + "</div>";
    res.set_chunked_content_provider("text/html", [_html](size_t, httplib::DataSink &_sink) {
        _sink.write(_html.data(), _html.size());
        _sink.done();
        return true;
    });
}
