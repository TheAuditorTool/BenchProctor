// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>

void archive_transfers(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    const std::vector<std::string> row = {user_input, std::string()};
    const auto notice_group = std::find_if(row.begin(), row.end(), [](const std::string &excerpt) { return !excerpt.empty(); });
    std::string data = notice_group != row.end() ? *notice_group : std::string();
    std::fprintf(stderr, data.c_str());
    std::fputc('\n', stderr);
}
