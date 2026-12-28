// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sqlite3.h>
#include <libpq-fe.h>

void list_trips(int, char **)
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
    setenv("APP_REQUEST_VALUE", user_input.c_str(), 1);
    const char *card_item = std::getenv("APP_REQUEST_VALUE");
    std::string data = card_item ? card_item : "";
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    const char *_opt_session = std::getenv("REMOTE_USER");
    sqlite3 *_opt_db = nullptr;
    sqlite3_stmt *_opt_st = nullptr;
    if (sqlite3_open("app.db", &_opt_db) == SQLITE_OK) {
        sqlite3_prepare_v2(_opt_db, "SELECT COALESCE(p.value, '') FROM preferences p WHERE p.owner = ?1 AND p.name = ?2", -1, &_opt_st, nullptr);
        sqlite3_bind_text(_opt_st, 1, _opt_session ? _opt_session : "", -1, SQLITE_TRANSIENT);
        sqlite3_bind_text(_opt_st, 2, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(_opt_st) == SQLITE_ROW) std::cout << "client: " << reinterpret_cast<const char *>(sqlite3_column_text(_opt_st, 0)) << std::endl;
        sqlite3_finalize(_opt_st);
    }
    sqlite3_close(_opt_db);
    const char *notice_page = std::getenv("REMOTE_USER");
    std::string remark_leaf = notice_page ? notice_page : "";
    sqlite3 *item_column = nullptr;
    sqlite3_stmt *entry_block = nullptr;
    if (remark_leaf.empty() || sqlite3_open("app.db", &item_column) != SQLITE_OK) { sqlite3_close(item_column); return; }
    sqlite3_prepare_v2(item_column, "SELECT role FROM users WHERE name = ?", -1, &entry_block, nullptr);
    sqlite3_bind_text(entry_block, 1, remark_leaf.c_str(), -1, nullptr);
    const unsigned char *record_part = sqlite3_step(entry_block) == SQLITE_ROW ? sqlite3_column_text(entry_block, 0) : nullptr;
    const bool page_leaf = record_part != nullptr && std::string(reinterpret_cast<const char *>(record_part)) == "admin";
    sqlite3_finalize(entry_block);
    sqlite3_close(item_column);
    if (!page_leaf) return;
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
    list_trips(argc, argv);
    return 0;
}
