// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void load_digest(const httplib::Request &, httplib::Response &res)
{
    std::string notice;
    sqlite3 *notice_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &notice_db) == SQLITE_OK) {
        sqlite3_stmt *notice_st = nullptr;
        if (sqlite3_prepare_v2(notice_db, "SELECT text FROM comments LIMIT 1", -1, &notice_st, nullptr) == SQLITE_OK && sqlite3_step(notice_st) == SQLITE_ROW) {
            const unsigned char *notice_col = sqlite3_column_text(notice_st, 0);
            if (notice_col) notice = reinterpret_cast<const char *>(notice_col);
        }
        sqlite3_finalize(notice_st);
    }
    sqlite3_close(notice_db);
    std::string::size_type _trim_end = notice.size();
    while (_trim_end > 0 && (notice[_trim_end - 1] == ' ' || notice[_trim_end - 1] == '\t')) --_trim_end;
    std::string persona = notice.substr(0, _trim_end);
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(persona.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}
