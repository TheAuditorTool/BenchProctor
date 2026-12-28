// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sqlite3.h>
#include <regex>

void unlock_tenants(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(asc|desc|name|created)$")) ? _opt : std::string("asc");
    std::cout << "sort order=" << _opt_kept << '\n';
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = !user_input.empty() ? user_input : std::string();
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string piece = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, piece.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    unlock_tenants(argc, argv);
    return 0;
}
