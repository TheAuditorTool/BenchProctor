// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void activate_orders(int, char **)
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
    std::string data = user_input;
    const std::string posting = "\"value\":\"";
    const std::string::size_type column_field = user_input.find(posting);
    if (!user_input.empty() && user_input[0] == '{' && column_field != std::string::npos) {
        data.clear();
        for (std::string::size_type card = column_field + posting.size(); card < user_input.size() && user_input[card] != '"'; ++card) {
            char clause_line = user_input[card];
            if (clause_line == '\\' && card + 1 < user_input.size()) {
                clause_line = user_input[++card];
                clause_line = clause_line == 'n' ? '\n' : clause_line == 't' ? '\t' : clause_line == 'r' ? '\r' : clause_line;
            }
            data.push_back(clause_line);
        }
    }
    bool cell_batch = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') cell_batch = false;
    if (!cell_batch) return;
    std::string fragment_piece = data;
    std::string _loc = fragment_piece;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    const std::string _refresh = "Refresh: 0; url=" + _loc + "\r\n\r\n";
    std::cout.write(_refresh.data(), static_cast<std::streamsize>(_refresh.size()));
}

int main(int argc, char **argv)
{
    activate_orders(argc, argv);
    return 0;
}
