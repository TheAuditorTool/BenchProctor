// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>
#include "httplib.h"

void close_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type topic = 1048576;
    auto tile_part = [topic](const std::string &caption) { return caption.size() > topic ? caption.substr(0, topic) : caption; };
    std::string data = tile_part(user_input);
    const std::string _opt = req.get_param_value("format");
    static const std::regex slot("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, slot) ? _opt : std::string("default");
    std::cout << "showing format " << _opt_kept << std::endl;
    static const std::regex content_record("^[a-zA-Z0-9_.#\\-]+$");
    std::string field_group = data.size() <= 256 && std::regex_match(data, content_record) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + field_group + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}
