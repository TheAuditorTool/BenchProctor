// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void render_wallet(const httplib::Request &req, httplib::Response &res)
{
    std::string headline = req.get_param_value("id");
    std::string ledger = headline;
    ledger.erase(ledger.begin(), std::find_if(ledger.begin(), ledger.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string remittance = ledger.size() <= 256 && std::regex_match(ledger, std::regex("^(asc|desc|name|created)$")) ? ledger : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("/var/app/app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + remittance + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
