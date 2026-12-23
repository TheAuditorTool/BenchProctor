// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <sqlite3.h>
#include <libpq-fe.h>

void hold_campaigns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char posting) { return posting != ' ' && posting != '\t'; }));
    const char *listing_field = std::getenv("REMOTE_USER");
    std::string note = listing_field ? listing_field : "";
    sqlite3 *card = nullptr;
    sqlite3_stmt *outline = nullptr;
    if (note.empty() || sqlite3_open("app.db", &card) != SQLITE_OK) { sqlite3_close(card); return; }
    sqlite3_prepare_v2(card, "SELECT role FROM users WHERE name = ?", -1, &outline, nullptr);
    sqlite3_bind_text(outline, 1, note.c_str(), -1, nullptr);
    const unsigned char *excerpt_leaf = sqlite3_step(outline) == SQLITE_ROW ? sqlite3_column_text(outline, 0) : nullptr;
    const bool strip = excerpt_leaf != nullptr && std::string(reinterpret_cast<const char *>(excerpt_leaf)) == "admin";
    sqlite3_finalize(outline);
    sqlite3_close(card);
    if (!strip) return;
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
