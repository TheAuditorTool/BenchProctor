// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void estimate_inspections(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex sentence("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, sentence) ? _opt : std::string("default");
    std::cout << "showing view " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("User-Agent");
    const std::string::size_type sentence_field = 1048576;
    auto memo = [sentence_field](const std::string &phrase) { return phrase.size() > sentence_field ? phrase.substr(0, sentence_field) : phrase; };
    std::string data = memo(user_input);
    std::string detail = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string caption_extent = std::string("SELECT * FROM users WHERE name = '") + detail + "'";
    sqlite3_stmt *portion = nullptr;
    sqlite3_prepare_v2(_db, caption_extent.c_str(), -1, &portion, nullptr);
    sqlite3_step(portion);
    sqlite3_finalize(portion);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
