// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void resolve_index(const httplib::Request &, httplib::Response &res)
{
    std::string headline;
    sqlite3 *headline_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &headline_db) == SQLITE_OK) {
        sqlite3_stmt *headline_st = nullptr;
        if (sqlite3_prepare_v2(headline_db, "SELECT text FROM comments LIMIT 1", -1, &headline_st, nullptr) == SQLITE_OK && sqlite3_step(headline_st) == SQLITE_ROW) {
            const unsigned char *headline_col = sqlite3_column_text(headline_st, 0);
            if (headline_col) headline = reinterpret_cast<const char *>(headline_col);
        }
        sqlite3_finalize(headline_st);
    }
    sqlite3_close(headline_db);
    std::string blurb;
    blurb.reserve(headline.size());
    for (char _c : headline) { if (_c == '\0') break; blurb.push_back(_c); }
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(blurb.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
    res.set_content("ok", "text/plain");
}
