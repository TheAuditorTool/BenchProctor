// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <algorithm>
#include <sqlite3.h>

void submit_segments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_USER_AGENT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const std::regex fragment("^[a-zA-Z0-9_.#\\-]+$");
    std::string detail_card = data.size() <= 256 && std::regex_match(data, fragment) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string content = std::string("SELECT * FROM users WHERE name = '") + detail_card + "'";
    sqlite3_stmt *_st = nullptr;
    sqlite3_prepare_v2(_db, content.c_str(), -1, &_st, nullptr);
    sqlite3_step(_st);
    sqlite3_finalize(_st);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    submit_segments(argc, argv);
    return 0;
}
