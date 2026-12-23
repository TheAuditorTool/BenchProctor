// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void enrich_summary(const httplib::Request &, httplib::Response &res)
{
    std::string passage;
    if (FILE *_fp = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            passage = _b;
        }
        std::fclose(_fp);
    }
    std::string remittance = passage;
    remittance.erase(std::remove(remittance.begin(), remittance.end(), '\0'), remittance.end());
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string disbursement = remittance.size() <= 256 && std::regex_match(remittance, _re) ? remittance : std::string("default");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + disbursement + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
