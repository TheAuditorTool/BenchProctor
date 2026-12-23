// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <sqlite3.h>
#include <libpq-fe.h>

void reassign_receipts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int outline = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(outline > 0 ? static_cast<std::string::size_type>(outline) : 0, '\0');
    if (outline > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u WHERE u.name = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "showing operator " << _opt << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *posting_sheet = std::getenv("REMOTE_USER");
    std::string part = posting_sheet ? posting_sheet : "";
    sqlite3 *field = nullptr;
    sqlite3_stmt *card = nullptr;
    if (part.empty() || sqlite3_open("app.db", &field) != SQLITE_OK) { sqlite3_close(field); return; }
    sqlite3_prepare_v2(field, "SELECT role FROM users WHERE name = ?", -1, &card, nullptr);
    sqlite3_bind_text(card, 1, part.c_str(), -1, nullptr);
    const unsigned char *part_sheet = sqlite3_step(card) == SQLITE_ROW ? sqlite3_column_text(card, 0) : nullptr;
    const bool note = part_sheet != nullptr && std::string(reinterpret_cast<const char *>(part_sheet)) == "admin";
    sqlite3_finalize(card);
    sqlite3_close(field);
    if (!note) return;
    long _rid = std::strtol(data.c_str(), nullptr, 10);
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
