// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <libpq-fe.h>
#include "httplib.h"

void archive_rendition(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.matches[1].str();
    std::string montage = footnote;
    montage.erase(std::remove(montage.begin(), montage.end(), '\0'), montage.end());
    PGconn *_pgc = PQsetdbLogin(nullptr, nullptr, nullptr, nullptr, "postgres://app:app@db:5432/app", nullptr, nullptr);
    const char *_pgvals[1] = { montage.c_str() };
    PGresult *_pgr = PQexecParams(_pgc, "UPDATE users SET locked = 0 WHERE name = $1", 1, nullptr, _pgvals, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}
