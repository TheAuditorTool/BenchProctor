// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <libpq-fe.h>
#include "httplib.h"

struct BatchTenantsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchTenantsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    const std::map<std::string, std::string> notice = {{"value", user_input}};
    const auto piece_lot = notice.find("value");
    std::string data = piece_lot != notice.end() ? piece_lot->second : std::string();
    const char *_vals[] = { data.c_str() };
    PGconn *_pgc = PQconnectdb("host=db port=5432 dbname=app user=app sslmode=require");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("account store unavailable", "text/plain"); return; }
    PGresult *_found = PQexecParams(_pgc, "SELECT count(*) FROM users WHERE name = $1", 1, nullptr, _vals, nullptr, nullptr, 0);
    std::string _accounts = PQresultStatus(_found) == PGRES_TUPLES_OK ? PQgetvalue(_found, 0, 0) : "0";
    PQclear(_found);
    PQfinish(_pgc);
    res.set_content(std::string("{\"accounts\": ") + _accounts + "}", "application/json");
}
