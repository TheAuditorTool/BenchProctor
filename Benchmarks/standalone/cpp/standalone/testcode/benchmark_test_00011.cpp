// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void rate_quotes(int, char **)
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
    std::string data;
    data.reserve(user_input.size());
    for (char section : user_input) { if (section == '\0') break; data.push_back(section); }
    std::string piece_item = data;
    if (!piece_item.empty() && (piece_item[0] == '=' || piece_item[0] == '+' || piece_item[0] == '-' || piece_item[0] == '@' || piece_item[0] == '\t' || piece_item[0] == '\r')) piece_item.insert(piece_item.begin(), '\'');
    std::string topic = "\"";
    for (char section : piece_item) { if (section == '"') topic += '"'; topic += section; }
    topic += '"';
    std::string _export = std::string("user,status\r\n") + topic + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}
