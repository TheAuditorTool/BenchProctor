// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <sqlite3.h>

void track_appointments(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char posting) { return posting != ' ' && posting != '\t'; }));
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, "SELECT name, email FROM users WHERE name = ?1", -1, &_st, nullptr);
    sqlite3_bind_text(_st, 1, data.c_str(), -1, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    track_appointments(argc, argv);
    return 0;
}
