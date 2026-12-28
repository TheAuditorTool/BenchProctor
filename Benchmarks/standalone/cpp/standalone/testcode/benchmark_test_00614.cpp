// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <algorithm>
#include <sqlite3.h>

void plan_proposals(int argc, char **argv)
{
    std::string user_input = (argc > 2) ? std::string(argv[2]) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char posting) { return posting != ' ' && posting != '\t'; }));
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string caption_line = std::string("SELECT name, email FROM users WHERE name = '") + data + "'";
    char **_rows = nullptr;
    int _nrow = 0, _ncol = 0;
    sqlite3_get_table(_db, caption_line.c_str(), &_rows, &_nrow, &_ncol, nullptr);
    for (int _r = 1; _r <= _nrow; ++_r) std::cout << (_rows[_r * _ncol + 1] ? _rows[_r * _ncol + 1] : "") << std::endl;
    sqlite3_free_table(_rows);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    plan_proposals(argc, argv);
    return 0;
}
