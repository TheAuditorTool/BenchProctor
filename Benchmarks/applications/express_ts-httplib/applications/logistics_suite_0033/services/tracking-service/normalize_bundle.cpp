// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void normalize_bundle(const httplib::Request &, httplib::Response &res)
{
    const char *excerpt_env = std::getenv("SHIPPING_INPUT_0033");
    std::string excerpt = excerpt_env ? std::string(excerpt_env) : std::string();
    const int _len = std::snprintf(nullptr, 0, "%s", excerpt.c_str());
    std::string consignment(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&consignment[0], consignment.size() + 1, "%s", excerpt.c_str());
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + consignment + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
