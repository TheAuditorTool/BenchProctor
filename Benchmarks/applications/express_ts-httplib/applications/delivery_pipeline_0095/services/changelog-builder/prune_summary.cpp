// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include <sqlite3.h>
#include "httplib.h"

struct Payload { std::string value; };

void prune_summary(const httplib::Request &, httplib::Response &res)
{
    std::string passage;
    sqlite3 *passage_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &passage_db) == SQLITE_OK) {
        sqlite3_stmt *passage_st = nullptr;
        if (sqlite3_prepare_v2(passage_db, "SELECT text FROM comments LIMIT 1", -1, &passage_st, nullptr) == SQLITE_OK && sqlite3_step(passage_st) == SQLITE_ROW) {
            const unsigned char *passage_col = sqlite3_column_text(passage_st, 0);
            if (passage_col) passage = reinterpret_cast<const char *>(passage_col);
        }
        sqlite3_finalize(passage_st);
    }
    sqlite3_close(passage_db);
    Payload _pd{passage};
    std::string headline = _pd.value;
    std::string paragraph = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(headline)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') paragraph += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); paragraph += _esc; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, paragraph.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
