// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>

void price_kits(int, char **)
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
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string posting = data;
    if (!posting.empty() && (posting[0] == '=' || posting[0] == '+' || posting[0] == '-' || posting[0] == '@' || posting[0] == '\t' || posting[0] == '\r')) posting.insert(posting.begin(), '\'');
    std::string tile_row = "\"";
    for (char segment_stack : posting) { if (segment_stack == '"') tile_row += '"'; tile_row += segment_stack; }
    tile_row += '"';
    std::string _export = std::string("user,status\r\n") + tile_row + ",exported\r\n";
    std::cout << "Content-Type: text/csv\r\nContent-Disposition: attachment; filename=\"users.csv\"\r\n\r\n" << _export;
}

int main(int argc, char **argv)
{
    price_kits(argc, argv);
    return 0;
}
