// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

static std::string cpp_own(const std::string &s) { std::string::size_type _b = s.find_first_not_of(" \t\r\n"); return _b == std::string::npos ? s : s.substr(_b); }

void collect_schedule(const httplib::Request &, httplib::Response &res)
{
    std::string heading;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            heading = _b;
        }
        std::fclose(_fp);
    }
    std::string handshake = cpp_own(heading);
    std::string subtitle = handshake.size() <= 256 && std::regex_match(handshake, std::regex("^(asc|desc|name|created)$")) ? handshake : std::string("asc");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + subtitle + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
