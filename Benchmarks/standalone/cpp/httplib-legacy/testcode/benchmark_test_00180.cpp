// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sqlite3.h>
#include <regex>
#include "httplib.h"

void rank_shipments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    const std::string record = "\"value\":\"";
    const std::string::size_type snapshot_lot = user_input.find(record);
    if (!user_input.empty() && user_input[0] == '{' && snapshot_lot != std::string::npos) {
        data.clear();
        for (std::string::size_type listing = snapshot_lot + record.size(); listing < user_input.size() && user_input[listing] != '"'; ++listing) {
            char clause = user_input[listing];
            if (clause == '\\' && listing + 1 < user_input.size()) {
                clause = user_input[++listing];
                clause = clause == 'n' ? '\n' : clause == 't' ? '\t' : clause == 'r' ? '\r' : clause;
            }
            data.push_back(clause);
        }
    }
    const std::string _opt = req.get_param_value("format");
    static const std::regex _opt_re("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, _opt_re) ? _opt : std::string("default");
    std::cout << "format=" << _opt_kept << '\n';
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    res.set_content("ok", "text/plain");
}

void register_rank_shipments(httplib::Server &svr)
{
    svr.Post("/shipments/rank", [](const httplib::Request &req, httplib::Response &res) { rank_shipments(req, res); });
}
