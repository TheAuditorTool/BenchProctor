// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include <sqlite3.h>
#include "httplib.h"

static size_t cpp_curl_collect(char *ptr, size_t sz, size_t nm, void *ud) { static_cast<std::string *>(ud)->append(ptr, sz * nm); return sz * nm; }

void publish_roster(const httplib::Request &, httplib::Response &res)
{
    std::string phrase;
    CURL *phrase_c = curl_easy_init();
    curl_easy_setopt(phrase_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(phrase_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(phrase_c, CURLOPT_WRITEDATA, &phrase);
    curl_easy_perform(phrase_c);
    curl_easy_cleanup(phrase_c);
    std::string remittance;
    remittance.reserve(phrase.size());
    for (char _c : phrase) { if (_c == '\0') break; remittance.push_back(_c); }
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + remittance + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
