// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include <sqlite3.h>
#include "httplib.h"

static size_t cpp_curl_collect(char *ptr, size_t sz, size_t nm, void *ud) { static_cast<std::string *>(ud)->append(ptr, sz * nm); return sz * nm; }

void export_checkpoint(const httplib::Request &, httplib::Response &res)
{
    std::string phrase;
    CURL *phrase_c = curl_easy_init();
    curl_easy_setopt(phrase_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(phrase_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(phrase_c, CURLOPT_WRITEDATA, &phrase);
    curl_easy_perform(phrase_c);
    curl_easy_cleanup(phrase_c);
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, phrase.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
