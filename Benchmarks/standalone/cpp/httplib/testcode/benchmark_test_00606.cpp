// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

void pause_dispatches(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("view");
    static const std::regex sentence("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, sentence) ? _opt : std::string("default");
    std::cout << "showing view " << _opt_kept << std::endl;
    std::string user_input = req.get_header_value("User-Agent");
    const std::string::size_type segment_strip = 1048576;
    auto extent = [segment_strip](const std::string &slot) { return slot.size() > segment_strip ? slot.substr(0, segment_strip) : slot; };
    std::string data = extent(user_input);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string detail = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_stmt *snapshot_card = nullptr;
    sqlite3_prepare_v2(_db, detail.c_str(), -1, &snapshot_card, nullptr);
    sqlite3_step(snapshot_card);
    sqlite3_finalize(snapshot_card);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
