// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>

void archive_stores(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + data + "'";
    char **part = nullptr;
    int record_column = 0, item = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &part, &record_column, &item, nullptr);
    for (int notice = 1; notice <= record_column; ++notice) std::cout << (part[notice * item + 1] ? part[notice * item + 1] : "") << std::endl;
    sqlite3_free_table(part);
    sqlite3_close(_db);
}
