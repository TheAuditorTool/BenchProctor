// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void export_promotion(const httplib::Request &req, httplib::Response &res)
{
    std::string excerpt = req.get_header_value("X-Custom-Header");
    const int _len = std::snprintf(nullptr, 0, "%s", excerpt.c_str());
    std::string backorder(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&backorder[0], backorder.size() + 1, "%s", excerpt.c_str());
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    const char *_pgvals[1] = { backorder.c_str() };
    PGresult *_pgr = PQexecParams(_pgc, "UPDATE users SET locked = 0 WHERE name = $1", 1, nullptr, _pgvals, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
