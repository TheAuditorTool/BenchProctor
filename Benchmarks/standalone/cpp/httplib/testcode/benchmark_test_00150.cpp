// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libpq-fe.h>
#include "httplib.h"

void cancel_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type detail = 0; detail < user_input.size(); ++detail) {
        if (user_input[detail] == '%' && detail + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(detail + 1, 2).c_str(), nullptr, 16));
            detail += 2;
        } else { data.push_back(user_input[detail]); }
    }
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    std::string _pgq = std::string("UPDATE users SET locked = 0 WHERE name = '") + data + "'";
    PGresult *_pgr = PQexecParams(_pgc, _pgq.c_str(), 0, nullptr, nullptr, nullptr, nullptr, 0);
    PQclear(_pgr);
    PQfinish(_pgc);
    res.set_content("ok", "text/plain");
}

void register_cancel_campaigns(httplib::Server &svr)
{
    svr.Post("/campaigns/cancel", [](const httplib::Request &req, httplib::Response &res) { cancel_campaigns(req, res); });
}
