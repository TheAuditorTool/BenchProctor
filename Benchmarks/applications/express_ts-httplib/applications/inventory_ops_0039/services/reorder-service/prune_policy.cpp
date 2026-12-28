// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void prune_policy(const httplib::Request &, httplib::Response &res)
{
    const char *snippet_env = std::getenv("INVENTORY_INPUT_0039");
    std::string snippet = snippet_env ? std::string(snippet_env) : std::string();
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("SELECT * FROM users WHERE name = '") + snippet + "'";
    PGresult *_pgr = PQexec(_pgc, _pgq.c_str());
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
