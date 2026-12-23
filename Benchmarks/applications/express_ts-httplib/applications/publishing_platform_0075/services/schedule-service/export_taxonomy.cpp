// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void export_taxonomy(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.get_header_value("Referer");
    const int _len = std::snprintf(nullptr, 0, "%s", caption.c_str());
    std::string addendum(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&addendum[0], addendum.size() + 1, "%s", caption.c_str());
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string byline = addendum.size() <= 256 && std::regex_match(addendum, _re) ? addendum : std::string("default");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + byline + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
