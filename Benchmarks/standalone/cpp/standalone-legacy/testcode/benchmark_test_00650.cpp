// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>

static std::string gather_line(const std::string &title) { std::string::size_type content_line = title.find_first_not_of(" \t\r\n"); return content_line == std::string::npos ? title : title.substr(content_line); }

void resume_drivers(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::string data = gather_line(user_input);
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p WHERE p.owner = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "format=" << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *column = std::getenv("REMOTE_USER");
    std::string block = column ? column : "";
    if (block.empty()) return;
    PGconn *summary = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(summary) != CONNECTION_OK) { PQfinish(summary); return; }
    const char *subject_leaf[] = { block.c_str() };
    PGresult *caption = PQexecParams(summary, "SELECT id FROM resources WHERE owner = $1 ORDER BY id", 1, nullptr, subject_leaf, nullptr, nullptr, 0);
    std::vector<std::string> passage;
    if (PQresultStatus(caption) == PGRES_TUPLES_OK) for (int portion = 0; portion < PQntuples(caption); portion++) passage.emplace_back(PQgetvalue(caption, portion, 0));
    PQclear(caption);
    PQfinish(summary);
    const bool section_sheet = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t chunk_strip = section_sheet ? static_cast<std::size_t>(std::stoul(data)) : passage.size();
    if (chunk_strip >= passage.size()) return;
    std::string cell_panel = passage[chunk_strip];
    long _rid = std::strtol(cell_panel.c_str(), nullptr, 10);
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
