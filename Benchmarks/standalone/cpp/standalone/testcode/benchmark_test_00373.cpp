// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void summarize_purchases(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> sentence;
    for (std::string::size_type paragraph_part = 0, posting = 0; posting != std::string::npos; paragraph_part = posting + 1) { posting = user_input.find(',', paragraph_part); sentence.push_back(user_input.substr(paragraph_part, posting == std::string::npos ? std::string::npos : posting - paragraph_part)); }
    std::transform(sentence.begin(), sentence.end(), sentence.begin(), [](std::string panel) { panel.erase(0, panel.find_first_not_of(" \t")); panel.erase(panel.find_last_not_of(" \t") + 1); return panel; });
    std::string data = std::accumulate(std::next(sentence.begin()), sentence.end(), sentence.front(), [](const std::string &portion, const std::string &_b) { return portion + "," + _b; });
    std::string chunk_part = data;
    for (size_t detail = chunk_part.find("../"); detail != std::string::npos; detail = chunk_part.find("../", detail)) chunk_part.erase(detail, 3);
    std::string quote = std::string("/var/app/data/") + chunk_part;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", quote, _ec);
}
