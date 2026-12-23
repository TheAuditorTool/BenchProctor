// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <libpq-fe.h>
#include "httplib.h"

void batch_collections(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string data = _bounded(user_input);
    std::string section = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created).*$")) ? data : std::string("asc");
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string subject_column = std::string("UPDATE users SET locked = 0 WHERE name = '") + section + "'";
    PGresult *_pgr = PQexecParams(_pgc, subject_column.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_batch_collections(httplib::Server &svr)
{
    svr.Post("/collections/batch", [](const httplib::Request &req, httplib::Response &res) { batch_collections(req, res); });
}
