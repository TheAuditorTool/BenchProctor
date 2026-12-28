// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>

void submit_dispatches(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ACCEPT_LANGUAGE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u WHERE u.name = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "showing locale " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const char *detail_row = std::getenv("REMOTE_USER");
    std::string memo_part = detail_row ? detail_row : "";
    sqlite3 *portion_sheet = nullptr;
    sqlite3_stmt *panel_card = nullptr;
    if (memo_part.empty() || sqlite3_open("app.db", &portion_sheet) != SQLITE_OK) { sqlite3_close(portion_sheet); return; }
    sqlite3_prepare_v2(portion_sheet, "SELECT role FROM users WHERE name = ?", -1, &panel_card, nullptr);
    sqlite3_bind_text(panel_card, 1, memo_part.c_str(), -1, nullptr);
    const unsigned char *block_row = sqlite3_step(panel_card) == SQLITE_ROW ? sqlite3_column_text(panel_card, 0) : nullptr;
    const bool part_field = block_row != nullptr && std::string(reinterpret_cast<const char *>(block_row)) == "admin";
    sqlite3_finalize(panel_card);
    sqlite3_close(portion_sheet);
    if (!part_field) return;
    long _rid = std::strtol(user_input.c_str(), nullptr, 10);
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
    submit_dispatches(argc, argv);
    return 0;
}
