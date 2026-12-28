// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <sqlite3.h>

void submit_promotions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char section) { return section != ' ' && section != '\t'; }));
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string fragment_page = std::string("SELECT * FROM users WHERE name = '") + data + "'";
    sqlite3_exec(_db, fragment_page.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    submit_promotions(argc, argv);
    return 0;
}
