// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sqlite3.h>

void summarize_receipts(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    static const std::regex notice("^[a-zA-Z0-9_.#\\-]+$");
    std::string item_stack = data.size() <= 256 && std::regex_match(data, notice) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + item_stack + "'";
    char **clause = nullptr;
    int part = 0, field = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &clause, &part, &field, nullptr);
    for (int posting_unit = 1; posting_unit <= part; ++posting_unit) std::cout << (clause[posting_unit * field + 1] ? clause[posting_unit * field + 1] : "") << std::endl;
    sqlite3_free_table(clause);
    sqlite3_close(_db);
}
