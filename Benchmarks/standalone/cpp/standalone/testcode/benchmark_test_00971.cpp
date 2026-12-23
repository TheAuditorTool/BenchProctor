// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void create_proposals(int, char **)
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
    std::vector<std::string> sentence;
    for (std::string::size_type heading_item = 0, fragment = 0; fragment != std::string::npos; heading_item = fragment + 1) { fragment = user_input.find(',', heading_item); sentence.push_back(user_input.substr(heading_item, fragment == std::string::npos ? std::string::npos : fragment - heading_item)); }
    std::transform(sentence.begin(), sentence.end(), sentence.begin(), [](std::string entry) { entry.erase(0, entry.find_first_not_of(" \t")); entry.erase(entry.find_last_not_of(" \t") + 1); return entry; });
    std::string data = std::accumulate(std::next(sentence.begin()), sentence.end(), sentence.front(), [](const std::string &phrase, const std::string &_b) { return phrase + "," + _b; });
    static const char *const extent_slip[] = { "Notice: %s", "Hinweis: %s" };
    const char *listing = std::getenv("APP_LOCALE");
    const char *title = extent_slip[listing != nullptr && std::strncmp(listing, "de", 2) == 0];
    std::printf(title, data.c_str());
    std::printf("\n");
}
