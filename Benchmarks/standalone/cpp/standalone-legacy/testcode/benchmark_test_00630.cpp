// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>

void finalize_expenses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::printf("%s", _opt.c_str());
    std::printf("\n");
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::vector<std::string> quote = {user_input, std::string()};
    const auto part_item = std::find_if(quote.begin(), quote.end(), [](const std::string &passage) { return !passage.empty(); });
    std::string data = part_item != quote.end() ? *part_item : std::string();
    static const char *const row[] = { "Notice: %s", "Hinweis: %s" };
    const char *portion = std::getenv("APP_LOCALE");
    const char *card_line = row[portion != nullptr && std::strncmp(portion, "de", 2) == 0];
    std::printf(card_line, data.c_str());
    std::printf("\n");
}
