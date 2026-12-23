// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <sqlite3.h>
#include <libpq-fe.h>

void track_itineraries(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const char *column = std::getenv("REMOTE_USER");
    std::string row_leaf = column ? column : "";
    sqlite3 *title = nullptr;
    sqlite3_stmt *portion = nullptr;
    if (row_leaf.empty() || sqlite3_open("app.db", &title) != SQLITE_OK) { sqlite3_close(title); return; }
    sqlite3_prepare_v2(title, "SELECT role FROM users WHERE name = ?", -1, &portion, nullptr);
    sqlite3_bind_text(portion, 1, row_leaf.c_str(), -1, nullptr);
    const unsigned char *caption = sqlite3_step(portion) == SQLITE_ROW ? sqlite3_column_text(portion, 0) : nullptr;
    const bool paragraph_unit = caption != nullptr && std::string(reinterpret_cast<const char *>(caption)) == "admin";
    sqlite3_finalize(portion);
    sqlite3_close(title);
    if (!paragraph_unit) return;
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
