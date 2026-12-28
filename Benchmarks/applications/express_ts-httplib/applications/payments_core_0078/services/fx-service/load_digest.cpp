// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include <sqlite3.h>
#include "httplib.h"

void load_digest(const httplib::Request &, httplib::Response &res)
{
    std::string paragraph;
    sqlite3 *paragraph_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &paragraph_db) == SQLITE_OK) {
        sqlite3_stmt *paragraph_st = nullptr;
        if (sqlite3_prepare_v2(paragraph_db, "SELECT text FROM comments LIMIT 1", -1, &paragraph_st, nullptr) == SQLITE_OK && sqlite3_step(paragraph_st) == SQLITE_ROW) {
            const unsigned char *paragraph_col = sqlite3_column_text(paragraph_st, 0);
            if (paragraph_col) paragraph = reinterpret_cast<const char *>(paragraph_col);
        }
        sqlite3_finalize(paragraph_st);
    }
    sqlite3_close(paragraph_db);
    const std::vector<std::string> _candidates = {paragraph, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string remittance = _kept != _candidates.end() ? *_kept : std::string();
    std::string ledger = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(remittance)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') ledger += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); ledger += _esc; }
    }
    std::string _hurl = ledger;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
