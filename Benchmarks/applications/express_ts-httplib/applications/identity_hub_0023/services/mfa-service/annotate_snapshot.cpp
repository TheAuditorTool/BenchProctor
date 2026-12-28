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

void annotate_snapshot(const httplib::Request &, httplib::Response &res)
{
    const char *subtitle_env = std::getenv("IDENTITY_INPUT_0023");
    std::string subtitle = subtitle_env ? std::string(subtitle_env) : std::string();
    std::string persona;
    if (!subtitle.empty()) persona = subtitle;
    std::string footnote = persona.size() <= 256 && std::regex_match(persona, std::regex("^(asc|desc|name|created)$")) ? persona : std::string("asc");
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    std::string _pgq = std::string("SELECT * FROM users WHERE name = '") + footnote + "'";
    PGresult *_pgr = PQexec(_pgc, _pgq.c_str());
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
