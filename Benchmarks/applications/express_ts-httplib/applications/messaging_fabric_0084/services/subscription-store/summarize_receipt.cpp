// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void summarize_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("Cookie");
    std::string bulletin;
    bulletin.reserve(excerpt.size());
    for (char _c : excerpt) { if (_c == '\0') break; bulletin.push_back(_c); }
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string subtitle = bulletin.size() <= 256 && std::regex_match(bulletin, _re) ? bulletin : std::string("default");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("SELECT * FROM users WHERE name = '") + subtitle + "'";
    PGresult *_pgr = PQexec(_pgc, _pgq.c_str());
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
