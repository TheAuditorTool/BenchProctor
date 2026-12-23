// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void cancel_channels(int, char **)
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
    std::vector<std::string> fragment;
    for (std::string::size_type panel_card = 0, phrase = 0; phrase != std::string::npos; panel_card = phrase + 1) { phrase = user_input.find(',', panel_card); fragment.push_back(user_input.substr(panel_card, phrase == std::string::npos ? std::string::npos : phrase - panel_card)); }
    std::transform(fragment.begin(), fragment.end(), fragment.begin(), [](std::string sentence) { sentence.erase(0, sentence.find_first_not_of(" \t")); sentence.erase(sentence.find_last_not_of(" \t") + 1); return sentence; });
    std::string data = std::accumulate(std::next(fragment.begin()), fragment.end(), fragment.front(), [](const std::string &entry, const std::string &_b) { return entry + "," + _b; });
    std::printf(data.c_str());
    std::printf("\n");
}
