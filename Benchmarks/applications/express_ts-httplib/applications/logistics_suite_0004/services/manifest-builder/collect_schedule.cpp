// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void collect_schedule(const httplib::Request &, httplib::Response &res)
{
    const char *excerpt_env = std::getenv("SHIPPING_INPUT_0004");
    std::string excerpt = excerpt_env ? std::string(excerpt_env) : std::string();
    std::string consignment = excerpt;
    consignment.erase(std::remove(consignment.begin(), consignment.end(), '\0'), consignment.end());
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string parcel = consignment.size() <= 256 && std::regex_match(consignment, _re) ? consignment : std::string("default");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + parcel + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
