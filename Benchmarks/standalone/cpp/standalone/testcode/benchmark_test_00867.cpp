// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <filesystem>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void confirm_parcels(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::vector<std::string> panel;
    for (std::string::size_type column_piece = 0, extent = 0; extent != std::string::npos; column_piece = extent + 1) { extent = user_input.find(',', column_piece); panel.push_back(user_input.substr(column_piece, extent == std::string::npos ? std::string::npos : extent - column_piece)); }
    std::transform(panel.begin(), panel.end(), panel.begin(), [](std::string sentence) { sentence.erase(0, sentence.find_first_not_of(" \t")); sentence.erase(sentence.find_last_not_of(" \t") + 1); return sentence; });
    std::string data = std::accumulate(std::next(panel.begin()), panel.end(), panel.front(), [](const std::string &detail, const std::string &_b) { return detail + "," + _b; });
    std::string summary_leaf = data.size() <= 256 && std::regex_match(data, std::regex("^(config|data|index|schema)$")) ? data : std::string("config");
    std::string posting = std::string("/var/app/data/") + summary_leaf;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", posting, _ec);
}
