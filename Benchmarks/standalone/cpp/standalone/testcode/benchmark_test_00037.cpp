// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <sqlite3.h>

void reserve_suppliers(int, char **)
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
    for (std::string::size_type strip = 0; strip < user_input.size(); ++strip) {
        if (user_input[strip] == '%' && strip + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(strip + 1, 2).c_str(), nullptr, 16));
            strip += 2;
        } else { data.push_back(user_input[strip]); }
    }
    static const std::regex remark_panel("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string clause = data.size() <= 256 && std::regex_match(data, remark_panel) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + clause + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
}
