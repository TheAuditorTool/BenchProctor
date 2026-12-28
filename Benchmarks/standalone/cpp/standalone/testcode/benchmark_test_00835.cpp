// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <vector>
#include <sqlite3.h>
#include <libpq-fe.h>

void summarize_loans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int element = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(element > 0 ? static_cast<std::string::size_type>(element) : 0, '\0');
    if (element > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p WHERE p.owner = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "showing format " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *quote_lot = std::getenv("REMOTE_USER");
    std::string sheet = quote_lot ? quote_lot : "";
    if (sheet.empty()) return;
    PGconn *extent_column = PQsetdbLogin("db.internal", "5432", nullptr, nullptr, "appdb", "app", "");
    if (PQstatus(extent_column) != CONNECTION_OK) { PQfinish(extent_column); return; }
    const char *caption_card[] = { sheet.c_str() };
    PGresult *piece_batch = PQexecParams(extent_column, "SELECT id FROM resources WHERE owner = $1 ORDER BY id", 1, nullptr, caption_card, nullptr, nullptr, 0);
    std::vector<std::string> piece_page;
    if (PQresultStatus(piece_batch) == PGRES_TUPLES_OK) for (int snapshot_item = 0; snapshot_item < PQntuples(piece_batch); snapshot_item++) piece_page.emplace_back(PQgetvalue(piece_batch, snapshot_item, 0));
    PQclear(piece_batch);
    PQfinish(extent_column);
    const bool item_lot = !data.empty() && data.size() <= 6 && data.find_first_not_of("0123456789") == std::string::npos;
    const std::size_t excerpt_leaf = item_lot ? static_cast<std::size_t>(std::stoul(data)) : piece_page.size();
    if (excerpt_leaf >= piece_page.size()) return;
    std::string piece_block = piece_page[excerpt_leaf];
    long _rid = std::strtol(piece_block.c_str(), nullptr, 10);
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

int main(int argc, char **argv)
{
    summarize_loans(argc, argv);
    return 0;
}
