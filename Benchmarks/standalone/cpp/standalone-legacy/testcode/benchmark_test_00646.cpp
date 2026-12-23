// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>

void close_timesheets(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u WHERE u.name = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "format: " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *caption = std::getenv("REMOTE_USER");
    std::string entry_leaf = caption ? caption : "";
    if (entry_leaf.empty()) return;
    PGconn *title = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(title) != CONNECTION_OK) { PQfinish(title); return; }
    const char *portion[] = { entry_leaf.c_str() };
    PGresult *passage = PQexecParams(title, "SELECT id FROM resources WHERE owner = $1 ORDER BY id", 1, nullptr, portion, nullptr, nullptr, 0);
    std::vector<std::string> section_block;
    if (PQresultStatus(passage) == PGRES_TUPLES_OK) for (int column = 0; column < PQntuples(passage); column++) section_block.emplace_back(PQgetvalue(passage, column, 0));
    PQclear(passage);
    PQfinish(title);
    const bool block = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t summary = block ? static_cast<std::size_t>(std::stoul(data)) : section_block.size();
    if (summary >= section_block.size()) return;
    std::string notice_row = section_block[summary];
    long _rid = std::strtol(notice_row.c_str(), nullptr, 10);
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
