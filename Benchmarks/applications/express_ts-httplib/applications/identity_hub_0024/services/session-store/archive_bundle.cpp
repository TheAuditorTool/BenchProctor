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

void archive_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.matches[1].str();
    std::string persona = !passage.empty() ? passage : std::string();
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string caption = persona.size() <= 256 && std::regex_match(persona, _re) ? persona : std::string("default");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + caption + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
