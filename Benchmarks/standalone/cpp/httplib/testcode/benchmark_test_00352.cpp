// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <libpq-fe.h>
#include "httplib.h"

void create_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::vector<std::string> _candidates = {user_input, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = _kept != _candidates.end() ? *_kept : std::string();
    long _rid = std::strtol(data.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    std::string _cookie = req.get_header_value("Cookie");
    std::string::size_type _sid_at = _cookie.find("sid=");
    std::string _sid = _sid_at == std::string::npos ? std::string() : _cookie.substr(_sid_at + 4, _cookie.find(';', _sid_at) == std::string::npos ? std::string::npos : _cookie.find(';', _sid_at) - _sid_at - 4);
    const char *_sid_val[] = { _sid.c_str() };
    PGresult *_ses = PQexecParams(_pgc, "SELECT owner FROM sessions WHERE sid = $1", 1, nullptr, _sid_val, nullptr, nullptr, 0);
    if (PQresultStatus(_ses) != PGRES_TUPLES_OK || PQntuples(_ses) != 1) { PQclear(_ses); PQfinish(_pgc); res.status = 401; res.set_content("no session", "text/plain"); return; }
    std::string _principal = PQgetvalue(_ses, 0, 0);
    PQclear(_ses);
    const char *_ids[] = { _rid_text.c_str(), _principal.c_str() };
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1 AND owner = $2", 2, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 2, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}

void register_create_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/create", [](const httplib::Request &req, httplib::Response &res) { create_subscriptions(req, res); });
}
