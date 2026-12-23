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

void normalize_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_header_value("Accept");
    std::string tagline = headline;
    tagline.erase(tagline.begin(), std::find_if(tagline.begin(), tagline.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string excerpt = tagline.size() <= 256 && std::regex_match(tagline, std::regex("^(asc|desc|name|created)$")) ? tagline : std::string("asc");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + excerpt + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
