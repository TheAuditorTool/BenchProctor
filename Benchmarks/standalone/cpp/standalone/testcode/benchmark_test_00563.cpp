// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <regex>
#include <sqlite3.h>

void publish_campaigns(int, char **)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/tmp/data", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    std::string notice = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created).*$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT name, email FROM users WHERE name = '") + notice + "'";
    char **tile_line = nullptr;
    int part = 0, field = 0;
    sqlite3_get_table(_db, _sqlq.c_str(), &tile_line, &part, &field, nullptr);
    for (int clause = 1; clause <= part; ++clause) std::cout << (tile_line[clause * field + 1] ? tile_line[clause * field + 1] : "") << std::endl;
    sqlite3_free_table(tile_line);
    sqlite3_close(_db);
}
