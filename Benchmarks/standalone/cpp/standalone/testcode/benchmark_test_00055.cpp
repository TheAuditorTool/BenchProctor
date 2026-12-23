// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sqlite3.h>

void settle_shifts(int, char **)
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
    std::string data;
    for (std::string::size_type notice = 0; notice < user_input.size(); ++notice) {
        if (user_input[notice] == '%' && notice + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(notice + 1, 2).c_str(), nullptr, 16));
            notice += 2;
        } else { data.push_back(user_input[notice]); }
    }
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *portion_sheet = nullptr;
    sqlite3_prepare_v2(_db, "SELECT * FROM users WHERE name = ?", -1, &portion_sheet, nullptr);
    sqlite3_bind_text(portion_sheet, 1, data.c_str(), -1, nullptr);
    sqlite3_step(portion_sheet);
    sqlite3_finalize(portion_sheet);
    sqlite3_close(_db);
}
