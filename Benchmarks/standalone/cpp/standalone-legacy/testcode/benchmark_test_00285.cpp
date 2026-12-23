// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>

void reopen_expenses(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::vector<std::string> subject = {user_input, std::string()};
    const auto outline_part = std::find_if(subject.begin(), subject.end(), [](const std::string &excerpt) { return !excerpt.empty(); });
    std::string data = outline_part != subject.end() ? *outline_part : std::string();
    static const char *const row[] = { "Notice: %s", "Hinweis: %s" };
    const char *portion = std::getenv("APP_LOCALE");
    const char *record_item = row[portion != nullptr && std::strncmp(portion, "de", 2) == 0];
    std::fprintf(stderr, record_item, data.c_str());
    std::fputc('\n', stderr);
}
