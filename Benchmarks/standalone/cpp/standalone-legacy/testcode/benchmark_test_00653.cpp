// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sqlite3.h>
#include <libpq-fe.h>

void rate_agreements(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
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
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data;
    for (std::string::size_type title = 0; title < user_input.size(); ++title) {
        if (user_input[title] == '%' && title + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(title + 1, 2).c_str(), nullptr, 16));
            title += 2;
        } else { data.push_back(user_input[title]); }
    }
    const char *snapshot_block = std::getenv("REMOTE_USER");
    std::string summary = snapshot_block ? snapshot_block : "";
    sqlite3 *caption = nullptr;
    sqlite3_stmt *block = nullptr;
    if (summary.empty() || sqlite3_open("app.db", &caption) != SQLITE_OK) { sqlite3_close(caption); return; }
    sqlite3_prepare_v2(caption, "SELECT role FROM users WHERE name = ?", -1, &block, nullptr);
    sqlite3_bind_text(block, 1, summary.c_str(), -1, nullptr);
    const unsigned char *element_tile = sqlite3_step(block) == SQLITE_ROW ? sqlite3_column_text(block, 0) : nullptr;
    const bool portion = element_tile != nullptr && std::string(reinterpret_cast<const char *>(element_tile)) == "admin";
    sqlite3_finalize(block);
    sqlite3_close(caption);
    if (!portion) return;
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
