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

void rotate_header(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_param_value("field");
    std::string headline;
    for (std::string::size_type _i = 0; _i < passage.size(); ++_i) {
        if (passage[_i] == '%' && _i + 2 < passage.size()) {
            headline.push_back((char)std::strtol(passage.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { headline.push_back(passage[_i]); }
    }
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string paragraph = headline.size() <= 256 && std::regex_match(headline, _re) ? headline : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + paragraph + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
