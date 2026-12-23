// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void collect_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("X-Forwarded-Host");
    std::string backorder;
    backorder.reserve(snippet.size());
    for (char _c : snippet) { if (_c == '\0') break; backorder.push_back(_c); }
    std::string restock = backorder.size() <= 256 && std::regex_match(backorder, std::regex("^(asc|desc|name|created)$")) ? backorder : std::string("asc");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + restock + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
