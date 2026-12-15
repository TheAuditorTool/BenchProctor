// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <vector>
#include <libpq-fe.h>
#include "httplib.h"

void review_enrollments(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string _acl_cookie = req.get_header_value("Cookie");
    std::string::size_type _acl_at = _acl_cookie.find("sid=");
    std::string _acl_who = _acl_at == std::string::npos ? std::string() : _acl_cookie.substr(_acl_at + 4, _acl_cookie.find(';', _acl_at) == std::string::npos ? std::string::npos : _acl_cookie.find(';', _acl_at) - _acl_at - 4);
    if (_acl_who.empty()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    PGconn *_acl_pg = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_acl_pg) != CONNECTION_OK) { PQfinish(_acl_pg); { res.status = 403; res.set_content("forbidden", "text/plain"); return; } }
    const char *_acl_key[] = { _acl_who.c_str() };
    PGresult *_acl_rows = PQexecParams(_acl_pg, "SELECT r.id FROM resources r JOIN sessions s ON s.owner = r.owner WHERE s.sid = $1 ORDER BY r.id", 1, nullptr, _acl_key, nullptr, nullptr, 0);
    std::vector<std::string> _owned_records;
    if (PQresultStatus(_acl_rows) == PGRES_TUPLES_OK) for (int _acl_i = 0; _acl_i < PQntuples(_acl_rows); _acl_i++) _owned_records.emplace_back(PQgetvalue(_acl_rows, _acl_i, 0));
    PQclear(_acl_rows);
    PQfinish(_acl_pg);
    const bool _acl_digits = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t _position = _acl_digits ? static_cast<std::size_t>(std::stoul(data)) : _owned_records.size();
    if (_position >= _owned_records.size()) { res.status = 403; res.set_content("forbidden", "text/plain"); return; }
    std::string arg = _owned_records[_position];
    long _rid = std::strtol(arg.c_str(), nullptr, 10);
    if (_rid <= 0) { res.status = 400; res.set_content("bad id", "text/plain"); return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); res.status = 503; res.set_content("resource store unavailable", "text/plain"); return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1", 1, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    res.set_content(std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}", "application/json");
}
