// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include <sqlite3.h>
#include "httplib.h"

static size_t cpp_curl_collect(char *ptr, size_t sz, size_t nm, void *ud) { static_cast<std::string *>(ud)->append(ptr, sz * nm); return sz * nm; }

void audit_checkpoint(const httplib::Request &, httplib::Response &res)
{
    std::string remark;
    CURL *remark_c = curl_easy_init();
    curl_easy_setopt(remark_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(remark_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(remark_c, CURLOPT_WRITEDATA, &remark);
    curl_easy_perform(remark_c);
    curl_easy_cleanup(remark_c);
    const int _len = std::snprintf(nullptr, 0, "%s", remark.c_str());
    std::string headline(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&headline[0], headline.size() + 1, "%s", remark.c_str());
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string caption = headline.size() <= 256 && std::regex_match(headline, _re) ? headline : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + caption + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, _sqlq.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
