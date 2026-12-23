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

void merge_header(const httplib::Request &req, httplib::Response &res)
{
    std::string quotation = req.get_header_value("Cookie");
    std::string transcript = !quotation.empty() ? quotation : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string citation = transcript.size() <= 256 && std::regex_match(transcript, _re) ? transcript : std::string("default");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("SELECT * FROM users WHERE name = '") + citation + "'";
    PGresult *_pgr = PQexec(_pgc, _pgq.c_str());
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
