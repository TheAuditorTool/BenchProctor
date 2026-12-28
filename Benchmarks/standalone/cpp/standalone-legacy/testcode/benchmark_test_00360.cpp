// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <algorithm>
#include <sqlite3.h>

void price_channels(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *sample = std::getenv("HTTP_ACCEPT");
    const std::string _opt = sample ? sample : "";
    sqlite3 *entry_leaf = nullptr;
    if (sqlite3_open("app.db", &entry_leaf) == SQLITE_OK) {
        sqlite3_stmt *block = nullptr;
        sqlite3_prepare_v2(entry_leaf, "SELECT COALESCE(title, '') FROM labels WHERE code = ?", -1, &block, nullptr);
        sqlite3_bind_text(block, 1, _opt.c_str(), -1, SQLITE_TRANSIENT);
        if (sqlite3_step(block) == SQLITE_ROW) std::cout << "view: " << reinterpret_cast<const char *>(sqlite3_column_text(block, 0)) << std::endl;
        sqlite3_finalize(block);
    }
    sqlite3_close(entry_leaf);
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string draft = data.size() <= 256 && std::regex_match(data, std::regex("^(asc|desc|name|created)$")) ? data : std::string("asc");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string detail = std::string("SELECT * FROM users WHERE name = '") + draft + "'";
    sqlite3_exec(_db, detail.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    price_channels(argc, argv);
    return 0;
}
