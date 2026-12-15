// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>
#include <vector>
#include <libpq-fe.h>

void review_inspections(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> _lookup = {{"value", user_input}};
    const auto _found_value = _lookup.find("value");
    std::string data = _found_value != _lookup.end() ? _found_value->second : std::string();
    const char *_acl_user = std::getenv("REMOTE_USER");
    std::string _acl_who = _acl_user ? _acl_user : "";
    if (_acl_who.empty()) return;
    PGconn *_acl_pg = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_acl_pg) != CONNECTION_OK) { PQfinish(_acl_pg); return; }
    const char *_acl_key[] = { _acl_who.c_str() };
    PGresult *_acl_rows = PQexecParams(_acl_pg, "SELECT id FROM resources WHERE owner = $1 ORDER BY id", 1, nullptr, _acl_key, nullptr, nullptr, 0);
    std::vector<std::string> _owned_records;
    if (PQresultStatus(_acl_rows) == PGRES_TUPLES_OK) for (int _acl_i = 0; _acl_i < PQntuples(_acl_rows); _acl_i++) _owned_records.emplace_back(PQgetvalue(_acl_rows, _acl_i, 0));
    PQclear(_acl_rows);
    PQfinish(_acl_pg);
    const bool _acl_digits = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t _position = _acl_digits ? static_cast<std::size_t>(std::stoul(data)) : _owned_records.size();
    if (_position >= _owned_records.size()) return;
    std::string arg = _owned_records[_position];
    long _rid = std::strtol(arg.c_str(), nullptr, 10);
    if (_rid <= 0) { std::cerr << "bad id" << std::endl; return; }
    std::string _rid_text = std::to_string(_rid);
    PGconn *_pgc = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(_pgc) != CONNECTION_OK) { PQfinish(_pgc); std::cerr << "resource store unavailable" << std::endl; return; }
    const char *_ids[] = { _rid_text.c_str() };
    PGresult *_changed = PQexecParams(_pgc, "UPDATE resources SET owner = 'archive' WHERE id = $1", 1, nullptr, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    std::cout << std::string("{\"archived\": ") + (_count.empty() ? std::string("0") : _count) + "}" << std::endl;
}
