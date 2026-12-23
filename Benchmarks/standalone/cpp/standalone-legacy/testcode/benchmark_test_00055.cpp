// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>

void tally_ratings(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const int record = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(record > 0 ? static_cast<std::string::size_type>(record) : 0, '\0');
    if (record > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string excerpt_card = data;
    if (!excerpt_card.empty() && (excerpt_card[0] == '=' || excerpt_card[0] == '+' || excerpt_card[0] == '-' || excerpt_card[0] == '@' || excerpt_card[0] == '\t' || excerpt_card[0] == '\r')) excerpt_card.insert(excerpt_card.begin(), '\'');
    std::string clause = "\"";
    for (char page : excerpt_card) { if (page == '"') clause += '"'; clause += page; }
    clause += '"';
    std::string _export = std::string("user,status\r\n") + clause + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}
