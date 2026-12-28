// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void prioritize_workorders(int, char **)
{
    std::string user_input;
    if (FILE *_fp = std::fopen("/etc/app/config", "r")) {
        char _b[256];
        if (std::fgets(_b, sizeof(_b), _fp)) {
            _b[std::strcspn(_b, "\n")] = 0;
            user_input = _b;
        }
        std::fclose(_fp);
    }
    std::vector<std::string> cell;
    for (std::string::size_type memo_extent = 0, sample = 0; sample != std::string::npos; memo_extent = sample + 1) { sample = user_input.find(',', memo_extent); cell.push_back(user_input.substr(memo_extent, sample == std::string::npos ? std::string::npos : sample - memo_extent)); }
    std::transform(cell.begin(), cell.end(), cell.begin(), [](std::string quote) { quote.erase(0, quote.find_first_not_of(" \t")); quote.erase(quote.find_last_not_of(" \t") + 1); return quote; });
    std::string data = std::accumulate(std::next(cell.begin()), cell.end(), cell.front(), [](const std::string &summary, const std::string &_b) { return summary + "," + _b; });
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    else _mode = 0;
    std::cout << _mode << std::endl;
}

int main(int argc, char **argv)
{
    prioritize_workorders(argc, argv);
    return 0;
}
