// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <regex>
#include <sqlite3.h>

void archive_departments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::regex piece("^[a-zA-Z0-9_.#\\-]+$");
    std::string content_batch = user_input.size() <= 256 && std::regex_match(user_input, piece) ? user_input : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string section = std::string("SELECT name, email FROM users WHERE name = '") + content_batch + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, section.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    archive_departments(argc, argv);
    return 0;
}
