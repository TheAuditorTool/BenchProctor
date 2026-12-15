// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <libpq-fe.h>

void update_categories(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int _len = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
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
    PGresult *_prepared = PQprepare(_pgc, "drop_resource", "DELETE FROM resources WHERE id = $1", 1, nullptr);
    PQclear(_prepared);
    PGresult *_changed = PQexecPrepared(_pgc, "drop_resource", 1, _ids, nullptr, nullptr, 0);
    std::string _count = PQcmdTuples(_changed);
    PQclear(_changed);
    PQfinish(_pgc);
    std::cout << std::string("{\"deleted\": ") + (_count.empty() ? std::string("0") : _count) + "}" << std::endl;
}
