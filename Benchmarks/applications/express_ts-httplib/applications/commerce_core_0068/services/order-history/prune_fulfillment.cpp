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
#include <sqlite3.h>
#include "httplib.h"

void prune_fulfillment(const httplib::Request &, httplib::Response &res)
{
    const char *citation_env = std::getenv("ORDERS_INPUT_0068");
    std::string citation = citation_env ? std::string(citation_env) : std::string();
    std::string backorder = citation;
    backorder.erase(std::remove(backorder.begin(), backorder.end(), '\0'), backorder.end());
    std::string voucher = backorder.size() <= 256 && std::regex_match(backorder, std::regex("^(asc|desc|name|created)$")) ? backorder : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + voucher + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
