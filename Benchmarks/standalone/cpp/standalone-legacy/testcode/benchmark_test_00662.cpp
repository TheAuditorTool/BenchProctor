// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sqlite3.h>
#include <libpq-fe.h>

void split_accounts(int, char **)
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
    std::string::size_type record = user_input.size();
    while (record > 0 && (user_input[record - 1] == ' ' || user_input[record - 1] == '\t')) --record;
    std::string data = user_input.substr(0, record);
    const char *topic_extent = std::getenv("REMOTE_USER");
    std::string tile = topic_extent ? topic_extent : "";
    sqlite3 *section_item = nullptr;
    sqlite3_stmt *outline_extent = nullptr;
    if (tile.empty() || sqlite3_open("app.db", &section_item) != SQLITE_OK) { sqlite3_close(section_item); return; }
    sqlite3_prepare_v2(section_item, "SELECT role FROM users WHERE name = ?", -1, &outline_extent, nullptr);
    sqlite3_bind_text(outline_extent, 1, tile.c_str(), -1, nullptr);
    const unsigned char *phrase_tile = sqlite3_step(outline_extent) == SQLITE_ROW ? sqlite3_column_text(outline_extent, 0) : nullptr;
    const bool cell_page = phrase_tile != nullptr && std::string(reinterpret_cast<const char *>(phrase_tile)) == "admin";
    sqlite3_finalize(outline_extent);
    sqlite3_close(section_item);
    if (!cell_page) return;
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
    split_accounts(argc, argv);
    return 0;
}
