// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <regex>
#include <stdexcept>
#include <sys/socket.h>
#include <netdb.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void merge_taxonomy(const httplib::Request &, httplib::Response &res)
{
    std::string subject;
    sqlite3 *subject_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &subject_db) == SQLITE_OK) {
        sqlite3_stmt *subject_st = nullptr;
        if (sqlite3_prepare_v2(subject_db, "SELECT text FROM comments LIMIT 1", -1, &subject_st, nullptr) == SQLITE_OK && sqlite3_step(subject_st) == SQLITE_ROW) {
            const unsigned char *subject_col = sqlite3_column_text(subject_st, 0);
            if (subject_col) subject = reinterpret_cast<const char *>(subject_col);
        }
        sqlite3_finalize(subject_st);
    }
    sqlite3_close(subject_db);
    std::string byline;
    try { byline = subject.substr(subject.find_first_not_of(" \t")); } catch (const std::out_of_range &) { byline.clear(); }
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (byline.size() > 2048 || !std::regex_match(byline, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = byline;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(addendum.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}
