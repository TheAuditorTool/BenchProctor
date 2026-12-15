// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void load_config(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.form.get_file("file").filename;
    const int _len = std::snprintf(nullptr, 0, "%s", remark.c_str());
    std::string montage(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&montage[0], montage.size() + 1, "%s", remark.c_str());
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + montage + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
