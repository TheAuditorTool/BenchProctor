// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>
#include <sqlite3.h>

void close_contacts(int, char **)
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
    const std::string::size_type fragment = 1048576;
    auto page_item = [fragment](const std::string &piece) { return piece.size() > fragment ? piece.substr(0, fragment) : piece; };
    std::string data = page_item(user_input);
    static const std::regex section("^[a-zA-Z0-9 _.#'=;\\-]+$");
    std::string subject = data.size() <= 256 && std::regex_match(data, section) ? data : std::string("default");
    sqlite3 *_db = nullptr;
    sqlite3_open("app.db", &_db);
    std::string block_entry = std::string("SELECT * FROM users WHERE name = '") + subject + "'";
    sqlite3_exec(_db, block_entry.c_str(), nullptr, nullptr, nullptr);
    sqlite3_close(_db);
}

int main(int argc, char **argv)
{
    close_contacts(argc, argv);
    return 0;
}
