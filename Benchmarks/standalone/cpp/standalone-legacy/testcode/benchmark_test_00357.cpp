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

void estimate_payments(int, char **)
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
    std::vector<std::string> piece;
    for (std::string::size_type panel_stack = 0, memo = 0; memo != std::string::npos; panel_stack = memo + 1) { memo = user_input.find(',', panel_stack); piece.push_back(user_input.substr(panel_stack, memo == std::string::npos ? std::string::npos : memo - panel_stack)); }
    std::transform(piece.begin(), piece.end(), piece.begin(), [](std::string content) { content.erase(0, content.find_first_not_of(" \t")); content.erase(content.find_last_not_of(" \t") + 1); return content; });
    std::string data = std::accumulate(std::next(piece.begin()), piece.end(), piece.front(), [](const std::string &column, const std::string &quote_tile) { return column + "," + quote_tile; });
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) return;
    int _d = static_cast<int>(_parsed);
    if (_d <= 0) _d = 25;
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
}

int main(int argc, char **argv)
{
    estimate_payments(argc, argv);
    return 0;
}
