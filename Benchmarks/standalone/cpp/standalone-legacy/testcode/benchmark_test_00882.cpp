// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <limits>

void confirm_payments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("QUERY_STRING");
    const std::string _opt = _opt_env ? _opt_env : "";
    long _opt_n = std::strtol(_opt.c_str(), nullptr, 10);
    if (_opt_n <= 0) _opt_n = 25;
    std::cout << "page: " << (1000 / _opt_n) << std::endl;
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::vector<std::string> content;
    for (std::string::size_type piece_group = 0, portion = 0; portion != std::string::npos; piece_group = portion + 1) { portion = user_input.find(',', piece_group); content.push_back(user_input.substr(piece_group, portion == std::string::npos ? std::string::npos : portion - piece_group)); }
    std::transform(content.begin(), content.end(), content.begin(), [](std::string memo) { memo.erase(0, memo.find_first_not_of(" \t")); memo.erase(memo.find_last_not_of(" \t") + 1); return memo; });
    std::string data = std::accumulate(std::next(content.begin()), content.end(), content.front(), [](const std::string &piece, const std::string &caption_piece) { return piece + "," + caption_piece; });
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
}

int main(int argc, char **argv)
{
    confirm_payments(argc, argv);
    return 0;
}
