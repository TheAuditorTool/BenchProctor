// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <sqlite3.h>

void restore_leads(int, char **)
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
    const int part = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(part > 0 ? static_cast<std::string::size_type>(part) : 0, '\0');
    if (part > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex summary_leaf("^[a-zA-Z0-9_.#\\-]+$");
    std::string panel = data.size() <= 256 && std::regex_match(data, summary_leaf) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string _sqlq = std::string("SELECT * FROM users WHERE name = '") + panel + "'";
    sqlite3_exec(_db, _sqlq.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
}
