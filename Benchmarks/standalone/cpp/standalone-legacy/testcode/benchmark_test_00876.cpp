// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <sqlite3.h>
#include <libpq-fe.h>

void resume_loans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_FOR");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::ostringstream piece;
    piece << user_input;
    std::string data = piece.str();
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u WHERE u.name = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "view=" << _opt << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *caption_piece = std::getenv("REMOTE_USER");
    std::string cell = caption_piece ? caption_piece : "";
    sqlite3 *tile = nullptr;
    sqlite3_stmt *sheet_block = nullptr;
    if (cell.empty() || sqlite3_open("app.db", &tile) != SQLITE_OK) { sqlite3_close(tile); return; }
    sqlite3_prepare_v2(tile, "SELECT role FROM users WHERE name = ?", -1, &sheet_block, nullptr);
    sqlite3_bind_text(sheet_block, 1, cell.c_str(), -1, nullptr);
    const unsigned char *piece_row = sqlite3_step(sheet_block) == SQLITE_ROW ? sqlite3_column_text(sheet_block, 0) : nullptr;
    const bool listing_block = piece_row != nullptr && std::string(reinterpret_cast<const char *>(piece_row)) == "admin";
    sqlite3_finalize(sheet_block);
    sqlite3_close(tile);
    if (!listing_block) return;
    long _rid = std::strtol(data.c_str(), nullptr, 10);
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
    resume_loans(argc, argv);
    return 0;
}
