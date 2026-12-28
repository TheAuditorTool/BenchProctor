// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void show_loans(int, char **)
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
    for (std::string::size_type segment_card = 0, remark = 0; remark != std::string::npos; segment_card = remark + 1) { remark = user_input.find(',', segment_card); cell.push_back(user_input.substr(segment_card, remark == std::string::npos ? std::string::npos : remark - segment_card)); }
    std::transform(cell.begin(), cell.end(), cell.begin(), [](std::string sample) { sample.erase(0, sample.find_first_not_of(" \t")); sample.erase(sample.find_last_not_of(" \t") + 1); return sample; });
    std::string data = std::accumulate(std::next(cell.begin()), cell.end(), cell.front(), [](const std::string &quote, const std::string &_b) { return quote + "," + _b; });
    size_t _n = data.size();
    int _mode;
    if (_n > 64) _mode = 2;
    else if (_n > 0) _mode = 1;
    std::cout << _mode << std::endl;
}

int main(int argc, char **argv)
{
    show_loans(argc, argv);
    return 0;
}
