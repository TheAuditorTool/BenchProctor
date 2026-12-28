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

void verify_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string subject = req.get_param_value("id");
    std::string persona;
    for (std::string::size_type _i = 0; _i < subject.size(); ++_i) {
        if (subject[_i] == '%' && _i + 2 < subject.size()) {
            persona.push_back((char)std::strtol(subject.substr(_i + 1, 2).c_str(), nullptr, 16));
            _i += 2;
        } else { persona.push_back(subject[_i]); }
    }
    std::string handshake = persona.size() <= 256 && std::regex_match(persona, std::regex("^(asc|desc|name|created)$")) ? persona : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + handshake + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
