// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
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

void prune_window(const httplib::Request &, httplib::Response &res)
{
    std::string subtitle;
    CURL *subtitle_c = curl_easy_init();
    curl_easy_setopt(subtitle_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(subtitle_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(subtitle_c, CURLOPT_WRITEDATA, &subtitle);
    curl_easy_perform(subtitle_c);
    curl_easy_cleanup(subtitle_c);
    std::string persona;
    if (!subtitle.empty()) persona = subtitle;
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string excerpt = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + excerpt + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
