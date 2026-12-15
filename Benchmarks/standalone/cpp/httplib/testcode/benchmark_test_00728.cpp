// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <libpq-fe.h>
#include "httplib.h"

void reserve_periods(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::map<std::string, std::string> _options = {{"value", user_input}};
    const std::map<std::string, std::string> _defaults = {{"value", ""}, {"mode", "plain"}};
    _options.insert(_defaults.begin(), _defaults.end());
    std::string data = _options["value"];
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
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1 AND owner = $2", 2, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
