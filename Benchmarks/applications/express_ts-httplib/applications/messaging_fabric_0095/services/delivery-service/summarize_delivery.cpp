// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void summarize_delivery(const httplib::Request &, httplib::Response &res)
{
    const char *synopsis_env = std::getenv("MESSAGING_INPUT_0095");
    std::string synopsis = synopsis_env ? std::string(synopsis_env) : std::string();
    std::string wording = synopsis.size() <= 256 && std::regex_match(synopsis, std::regex("^(asc|desc|name|created)$")) ? synopsis : std::string("asc");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("SELECT * FROM users WHERE name = '") + wording + "'";
    PGresult *_pgr = PQexec(_pgc, _pgq.c_str());
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
