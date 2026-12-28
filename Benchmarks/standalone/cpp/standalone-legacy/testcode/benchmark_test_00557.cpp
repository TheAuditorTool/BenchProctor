// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>

void detail_agreements(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::string::size_type detail = 1048576;
    auto segment_stack = [detail](const std::string &posting_group) { return posting_group.size() > detail ? posting_group.substr(0, detail) : posting_group; };
    std::string data = segment_stack(user_input);
    const char *excerpt_card = std::getenv("REMOTE_USER");
    std::string part_batch = excerpt_card ? excerpt_card : "";
    sqlite3 *subject_panel = nullptr;
    sqlite3_stmt *card_panel = nullptr;
    if (part_batch.empty() || sqlite3_open("app.db", &subject_panel) != SQLITE_OK) { sqlite3_close(subject_panel); return; }
    sqlite3_prepare_v2(subject_panel, "SELECT role FROM users WHERE name = ?", -1, &card_panel, nullptr);
    sqlite3_bind_text(card_panel, 1, part_batch.c_str(), -1, nullptr);
    const unsigned char *summary_group = sqlite3_step(card_panel) == SQLITE_ROW ? sqlite3_column_text(card_panel, 0) : nullptr;
    const bool field_page = summary_group != nullptr && std::string(reinterpret_cast<const char *>(summary_group)) == "admin";
    sqlite3_finalize(card_panel);
    sqlite3_close(subject_panel);
    if (!field_page) return;
    sqlite3 *_db = nullptr;
    if (sqlite3_open("app.db", &_db) != SQLITE_OK) { sqlite3_close(_db); std::cerr << "document store unavailable" << std::endl; return; }
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, body FROM documents WHERE id = ?", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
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
    detail_agreements(argc, argv);
    return 0;
}
