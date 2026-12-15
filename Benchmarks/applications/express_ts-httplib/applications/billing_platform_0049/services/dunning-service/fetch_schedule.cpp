// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void fetch_schedule(const httplib::Request &, httplib::Response &res)
{
    const char *citation_env = std::getenv("BILLING_INPUT_0049");
    std::string citation = citation_env ? std::string(citation_env) : std::string();
    std::string dunning;
    dunning.reserve(citation.size());
    for (char _c : citation) { if (_c == '\0') break; dunning.push_back(_c); }
    std::string remittance = dunning.size() <= 256 && std::regex_match(dunning, std::regex("^(asc|desc|name|created)$")) ? dunning : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + remittance + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
