// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sqlite3.h>

void track_prices(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string subject = user_input.size() <= 256 && std::regex_match(user_input, std::regex("^(asc|desc|name|created).*$")) ? user_input : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string cell_field = std::string("SELECT * FROM users WHERE name = '") + subject + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, cell_field.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    track_prices(argc, argv);
    return 0;
}
