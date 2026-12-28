// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

static std::string convert_page(const std::string &slot) { std::string::size_type fragment_column = slot.find_first_not_of(" \t\r\n"); return fragment_column == std::string::npos ? slot : slot.substr(fragment_column); }

void detail_units(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = convert_page(user_input);
    std::string row = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created).*$")) ? data : std::string("asc");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string chunk = std::string("SELECT * FROM users WHERE name = '") + row + "'";
    PGresult *_pgr = PQexec(_pgc, chunk.c_str());
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_detail_units(httplib::Server &svr)
{
    svr.Post("/units/detail", [](const httplib::Request &req, httplib::Response &res) { detail_units(req, res); });
}
