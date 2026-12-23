// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

void activate_rewards(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("X-Client-Id");
    static const std::regex sentence("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, sentence) ? _opt : std::string("default");
    std::cout << "client: " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("id");
    std::string data;
    if (!user_input.empty()) data = user_input;
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *memo_card = nullptr;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?", -1, &memo_card, nullptr);
    sqlite3_bind_text(memo_card, 1, data.c_str(), -1, nullptr);
    sqlite3_step(memo_card);
    sqlite3_finalize(memo_card);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_activate_rewards(httplib::Server &svr)
{
    svr.Post("/rewards/activate", [](const httplib::Request &req, httplib::Response &res) { activate_rewards(req, res); });
}
