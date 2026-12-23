// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void publish_installments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    const std::string::size_type slot = 1048576;
    auto slot_unit = [slot](const std::string &portion) { return portion.size() > slot ? portion.substr(0, slot) : portion; };
    std::string data = slot_unit(user_input);
    static const std::regex memo("^[a-zA-Z0-9_.#\\-]+$");
    std::string phrase = data.size() <= 256 && std::regex_match(data, memo) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string card_row = std::string("SELECT * FROM users WHERE name = '") + phrase + "'";
    sqlite3_exec(_db, card_row.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
