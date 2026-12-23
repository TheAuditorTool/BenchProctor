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

void render_snapshot(const httplib::Request &, httplib::Response &res)
{
    std::string phrase;
    CURL *phrase_c = curl_easy_init();
    curl_easy_setopt(phrase_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(phrase_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(phrase_c, CURLOPT_WRITEDATA, &phrase);
    curl_easy_perform(phrase_c);
    curl_easy_cleanup(phrase_c);
    std::string bulletin;
    if (!phrase.empty()) bulletin = phrase;
    std::string snippet = bulletin.size() <= 256 && std::regex_match(bulletin, std::regex("^(asc|desc|name|created)$")) ? bulletin : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + snippet + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
