// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <stdexcept>
#include <sqlite3.h>
#include <libpq-fe.h>

void batch_visits(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const char *summary = std::getenv("REMOTE_USER");
    std::string field_batch = summary ? summary : "";
    sqlite3 *portion = nullptr;
    sqlite3_stmt *title = nullptr;
    if (field_batch.empty() || sqlite3_open("app.db", &portion) != SQLITE_OK) { sqlite3_close(portion); return; }
    sqlite3_prepare_v2(portion, "SELECT role FROM users WHERE name = ?", -1, &title, nullptr);
    sqlite3_bind_text(title, 1, field_batch.c_str(), -1, nullptr);
    const unsigned char *passage = sqlite3_step(title) == SQLITE_ROW ? sqlite3_column_text(title, 0) : nullptr;
    const bool note_page = passage != nullptr && std::string(reinterpret_cast<const char *>(passage)) == "admin";
    sqlite3_finalize(title);
    sqlite3_close(portion);
    if (!note_page) return;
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
