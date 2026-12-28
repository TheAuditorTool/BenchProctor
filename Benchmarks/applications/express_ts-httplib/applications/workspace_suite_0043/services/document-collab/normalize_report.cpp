// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include <sqlite3.h>
#include "httplib.h"

static size_t cpp_curl_collect(char *ptr, size_t sz, size_t nm, void *ud) { static_cast<std::string *>(ud)->append(ptr, sz * nm); return sz * nm; }

void normalize_report(const httplib::Request &, httplib::Response &res)
{
    std::string note;
    CURL *note_c = curl_easy_init();
    curl_easy_setopt(note_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(note_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(note_c, CURLOPT_WRITEDATA, &note);
    curl_easy_perform(note_c);
    curl_easy_cleanup(note_c);
    std::string footnote = note;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = note.find(_member);
    if (!note.empty() && note[0] == '{' && _member_at != std::string::npos) {
        footnote.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < note.size() && note[_pos] != '"'; ++_pos) {
            char _fc = note[_pos];
            if (_fc == '\\' && _pos + 1 < note.size()) {
                _fc = note[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            footnote.push_back(_fc);
        }
    }
    std::string phrase = footnote.size() <= 256 && std::regex_match(footnote, std::regex("^(asc|desc|name|created)$")) ? footnote : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + phrase + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
