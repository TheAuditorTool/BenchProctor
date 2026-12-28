// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sqlite3.h>

void submit_menus(int, char **)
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
    const char *sheet = std::getenv("REMOTE_USER");
    std::string slot_lot = sheet ? sheet : "";
    sqlite3 *element = nullptr;
    sqlite3_stmt *remark_block = nullptr;
    if (slot_lot.empty() || sqlite3_open("app.db", &element) != SQLITE_OK) { sqlite3_close(element); return; }
    sqlite3_prepare_v2(element, "SELECT role FROM users WHERE name = ?", -1, &remark_block, nullptr);
    sqlite3_bind_text(remark_block, 1, slot_lot.c_str(), -1, nullptr);
    const unsigned char *snapshot_field = sqlite3_step(remark_block) == SQLITE_ROW ? sqlite3_column_text(remark_block, 0) : nullptr;
    const bool element_row = snapshot_field != nullptr && std::string(reinterpret_cast<const char *>(snapshot_field)) == "admin";
    sqlite3_finalize(remark_block);
    sqlite3_close(element);
    if (!element_row) return;
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); std::cerr << "document store unavailable" << std::endl; return; }
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, user_input.c_str(), -1, nullptr);
    if (sqlite3_step(_st) != SQLITE_ROW) { sqlite3_finalize(_st); sqlite3_close(_db); std::cerr << "no such document" << std::endl; return; }
    const unsigned char *_name_col = sqlite3_column_text(_st, 0);
    const unsigned char *_body_col = sqlite3_column_text(_st, 1);
    std::string _doc = std::string(_name_col ? reinterpret_cast<const char *>(_name_col) : "") + "\n" + (_body_col ? reinterpret_cast<const char *>(_body_col) : "");
    sqlite3_finalize(_st);
    sqlite3_close(_db);
    std::cout << _doc << std::endl;
}

int main(int argc, char **argv)
{
    submit_menus(argc, argv);
    return 0;
}
