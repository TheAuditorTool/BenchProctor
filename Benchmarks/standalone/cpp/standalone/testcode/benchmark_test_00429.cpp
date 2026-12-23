// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <sqlite3.h>
#include <libpq-fe.h>

void pause_venues(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::vector<std::string> strip;
    for (std::string::size_type excerpt_panel = 0, note = 0; note != std::string::npos; excerpt_panel = note + 1) { note = user_input.find(',', excerpt_panel); strip.push_back(user_input.substr(excerpt_panel, note == std::string::npos ? std::string::npos : note - excerpt_panel)); }
    std::transform(strip.begin(), strip.end(), strip.begin(), [](std::string card) { card.erase(0, card.find_first_not_of(" \t")); card.erase(card.find_last_not_of(" \t") + 1); return card; });
    std::string data = std::accumulate(std::next(strip.begin()), strip.end(), strip.front(), [](const std::string &posting, const std::string &cell_strip) { return posting + "," + cell_strip; });
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p WHERE p.owner = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "client=" << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << '\n';
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *field = std::getenv("REMOTE_USER");
    std::string outline = field ? field : "";
    sqlite3 *part = nullptr;
    sqlite3_stmt *cell_sheet = nullptr;
    if (outline.empty() || sqlite3_open("app.db", &part) != SQLITE_OK) { sqlite3_close(part); return; }
    sqlite3_prepare_v2(part, "SELECT role FROM users WHERE name = ?", -1, &cell_sheet, nullptr);
    sqlite3_bind_text(cell_sheet, 1, outline.c_str(), -1, nullptr);
    const unsigned char *panel_card = sqlite3_step(cell_sheet) == SQLITE_ROW ? sqlite3_column_text(cell_sheet, 0) : nullptr;
    const bool heading_leaf = panel_card != nullptr && std::string(reinterpret_cast<const char *>(panel_card)) == "admin";
    sqlite3_finalize(cell_sheet);
    sqlite3_close(part);
    if (!heading_leaf) return;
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
