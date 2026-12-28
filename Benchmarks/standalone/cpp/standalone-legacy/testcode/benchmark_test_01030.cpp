// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sqlite3.h>

void pause_vehicles(int argc, char **argv)
{
    const std::string _opt = (argc > 3) ? argv[3] : "";
    static const std::regex _opt_re("^[a-zA-Z0-9_.#\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, _opt_re) ? _opt : std::string("default");
    std::cout << "view: " << _opt_kept << std::endl;
    std::string user_input;
    std::getline(std::cin, user_input);
    std::string data;
    if (!user_input.empty()) data = user_input;
    std::string quote = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string remark_group = std::string("SELECT * FROM users WHERE name = '") + quote + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, remark_group.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    pause_vehicles(argc, argv);
    return 0;
}
