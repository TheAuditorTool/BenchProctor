// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void verify_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_header_value("Referer");
    std::string remittance;
    for (std::string::size_type _i = 0; _i < subject.size(); ++_i) {
        if (subject[_i] == '%' && _i + 2 < subject.size()) {
            remittance.push_back((char)std::strtol(subject.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { remittance.push_back(subject[_i]); }
    }
    static const std::regex _re("^[a-zA-Z0-9_.#\\-]+$");
    std::string disbursement = remittance.size() <= 256 && std::regex_match(remittance, _re) ? remittance : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + disbursement + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
