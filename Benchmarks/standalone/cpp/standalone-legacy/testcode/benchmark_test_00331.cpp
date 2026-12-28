// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>

void restore_venues(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p WHERE p.owner = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "locale: " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *piece = std::getenv("REMOTE_USER");
    std::string sentence_row = piece ? piece : "";
    if (sentence_row.empty()) return;
    PGconn *sheet_leaf = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(sheet_leaf) != CONNECTION_OK) { PQfinish(sheet_leaf); return; }
    const char *cell_unit[] = { sentence_row.c_str() };
    PGresult *block_lot = PQexecParams(sheet_leaf, "SELECT id FROM resources WHERE owner = $1 ORDER BY id", 1, nullptr, cell_unit, nullptr, nullptr, 0);
    std::vector<std::string> row_leaf;
    if (PQresultStatus(block_lot) == PGRES_TUPLES_OK) for (int remark_group = 0; remark_group < PQntuples(block_lot); remark_group++) row_leaf.emplace_back(PQgetvalue(block_lot, remark_group, 0));
    PQclear(block_lot);
    PQfinish(sheet_leaf);
    const bool draft_slip = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t block_tile = draft_slip ? static_cast<std::size_t>(std::stoul(data)) : row_leaf.size();
    if (block_tile >= row_leaf.size()) return;
    std::string phrase_lot = row_leaf[block_tile];
    long _rid = std::strtol(phrase_lot.c_str(), nullptr, 10);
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

int main(int argc, char **argv)
{
    restore_venues(argc, argv);
    return 0;
}
