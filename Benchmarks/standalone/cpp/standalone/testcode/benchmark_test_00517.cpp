// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <sqlite3.h>

void duplicate_fleets(int, char **)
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
    const std::string::size_type subject = 1048576;
    auto piece_unit = [subject](const std::string &section) { return section.size() > subject ? section.substr(0, subject) : section; };
    std::string data = piece_unit(user_input);
    static const std::regex content("^[a-zA-Z0-9_.#\\-]+$");
    std::string piece_item = data.size() <= 256 && std::regex_match(data, content) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string fragment_batch = std::string("SELECT * FROM users WHERE name = '") + piece_item + "'";
    sqlite3_exec(_db, fragment_batch.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    duplicate_fleets(argc, argv);
    return 0;
}
