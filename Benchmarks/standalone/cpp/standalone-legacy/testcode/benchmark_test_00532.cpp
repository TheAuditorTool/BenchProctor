// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <sstream>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void settle_categories(int, char **)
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
    std::vector<std::string> passage;
    for (std::string::size_type heading_group = 0, sentence = 0; sentence != std::string::npos; heading_group = sentence + 1) { sentence = user_input.find(',', heading_group); passage.push_back(user_input.substr(heading_group, sentence == std::string::npos ? std::string::npos : sentence - heading_group)); }
    std::transform(passage.begin(), passage.end(), passage.begin(), [](std::string cell) { cell.erase(0, cell.find_first_not_of(" \t")); cell.erase(cell.find_last_not_of(" \t") + 1); return cell; });
    std::string data = std::accumulate(std::next(passage.begin()), passage.end(), passage.front(), [](const std::string &listing, const std::string &section_sheet) { return listing + "," + section_sheet; });
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; if (__builtin_add_overflow(_total, static_cast<int>(_term), &_total)) return; }
    std::cout << "sum=" << _total << std::endl;
}
