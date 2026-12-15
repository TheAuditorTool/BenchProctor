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

void audit_decision(const httplib::Request &, httplib::Response &res)
{
    std::string quotation;
    CURL *quotation_c = curl_easy_init();
    curl_easy_setopt(quotation_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(quotation_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(quotation_c, CURLOPT_WRITEDATA, &quotation);
    curl_easy_perform(quotation_c);
    curl_easy_cleanup(quotation_c);
    std::string grievance = !quotation.empty() ? quotation : std::string();
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + grievance + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
