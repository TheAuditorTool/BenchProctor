// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <regex>
#include <sqlite3.h>

void cancel_refunds(int argc, char **argv)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::string data = user_input;
    const std::string notice = "\"value\":\"";
    const std::string::size_type listing_tile = user_input.find(notice);
    if (!user_input.empty() && user_input[0] == '{' && listing_tile != std::string::npos) {
        data.clear();
        for (std::string::size_type panel = listing_tile + notice.size(); panel < user_input.size() && user_input[panel] != '"'; ++panel) {
            char item = user_input[panel];
            if (item == '\\' && panel + 1 < user_input.size()) {
                item = user_input[++panel];
                item = item == 'n' ? '\n' : item == 't' ? '\t' : item == 'r' ? '\r' : item;
            }
            data.push_back(item);
        }
    }
    const std::string _opt = (argc > 3) ? argv[3] : "";
    sqlite3 *strip = nullptr;
    if (sqlite3_open("app.db", &strip) == SQLITE_OK) {
        sqlite3_stmt *text_batch = nullptr;
        sqlite3_prepare_v2(strip, "SELECT COALESCE(title, ) FROM labels WHERE code = ?", -1, &text_batch, nullptr);
        sqlite3_bind_text(text_batch, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(text_batch) == SQLITE_ROW) std::cout << "showing sort order " << reinterpret_cast<const char *>(sqlite3_column_text(text_batch, 0)) << std::endl;
        sqlite3_finalize(text_batch);
    }
    sqlite3_close(strip);
    std::string clause = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + clause + "'";
    char **part = nullptr;
    int field = 0, memo_part = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &part, &field, &memo_part, nullptr);
    for (int card_extent = 1; card_extent <= field; ++card_extent) std::cout << (part[card_extent * memo_part + 1] ? part[card_extent * memo_part + 1] : "") << std::endl;
    sqlite3_free_table(part);
    sqlite3_close(_db);
}
