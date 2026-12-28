// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void rotate_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string heading = req.body;
    std::string cohort = heading;
    cohort.erase(cohort.begin(), std::find_if(cohort.begin(), cohort.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string gauge = cohort.size() <= 256 && std::regex_match(cohort, std::regex("^(asc|desc|name|created)$")) ? cohort : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + gauge + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
