// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <sqlite3.h>
#include <libpq-fe.h>

void detail_tours(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(u.role, '') FROM users u WHERE u.name = ?1", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW && std::string(reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0))) == "admin") std::cout << "format=" << _opt << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *panel_slip = std::getenv("REMOTE_USER");
    std::string section_extent = panel_slip ? panel_slip : "";
    sqlite3 *notice_line = nullptr;
    sqlite3_stmt *panel_stack = nullptr;
    if (section_extent.empty() || sqlite3_open("app.db", &notice_line) != SQLITE_OK) { sqlite3_close(notice_line); return; }
    sqlite3_prepare_v2(notice_line, "SELECT role FROM users WHERE name = ?", -1, &panel_stack, nullptr);
    sqlite3_bind_text(panel_stack, 1, section_extent.c_str(), -1, nullptr);
    const unsigned char *slot_field = sqlite3_step(panel_stack) == SQLITE_ROW ? sqlite3_column_text(panel_stack, 0) : nullptr;
    const bool excerpt_piece = slot_field != nullptr && std::string(reinterpret_cast<const char *>(slot_field)) == "admin";
    sqlite3_finalize(panel_stack);
    sqlite3_close(notice_line);
    if (!excerpt_piece) return;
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

int main(int argc, char **argv)
{
    detail_tours(argc, argv);
    return 0;
}
