// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libpq-fe.h>
#include "httplib.h"

void reopen_patients(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Authorization");
    std::string data;
    data.reserve(user_input.size());
    for (char record : user_input) { if (record == '\0') break; data.push_back(record); }
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string cell_column = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, cell_column.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_reopen_patients(httplib::Server &svr)
{
    svr.Post("/patients/reopen", [](const httplib::Request &req, httplib::Response &res) { reopen_patients(req, res); });
}
