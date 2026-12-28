// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <sqlite3.h>

void suspend_tours(int, char **)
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
    const int posting = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(posting > 0 ? static_cast<std::string::size_type>(posting) : 0, '\0');
    if (posting > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    sqlite3 *card_extent = nullptr;
    if (sqlite3_open("app.db", &card_extent) == SQLITE_OK) {
        sqlite3_stmt *content = nullptr;
        sqlite3_prepare_v2(card_extent, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &content, nullptr);
        sqlite3_bind_text(content, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(content) == SQLITE_ROW) std::cout << "showing view " << reinterpret_cast<const char *>(sqlite3_column_text(content, 0)) << std::endl;
        sqlite3_finalize(content);
    }
    sqlite3_close(card_extent);
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string memo = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_exec(_db, memo.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    suspend_tours(argc, argv);
    return 0;
}
