// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libpq-fe.h>
#include <regex>
#include "httplib.h"

void duplicate_coupons(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(asc|desc|name|created)$")) ? _opt : std::string("asc");
    std::cout << "sort order=" << _opt_kept << '\n';
    std::string user_input = req.form.get_file("upload").content;
    const std::string::size_type tile = 1048576;
    auto cell_row = [tile](const std::string &topic) { return topic.size() > tile ? topic.substr(0, tile) : topic; };
    std::string data = cell_row(user_input);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string caption = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, caption.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_duplicate_coupons(httplib::Server &svr)
{
    svr.Post("/coupons/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_coupons(req, res); });
}
