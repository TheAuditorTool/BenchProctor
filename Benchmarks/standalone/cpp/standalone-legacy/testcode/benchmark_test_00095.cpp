// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void create_prescriptions(int, char **)
{
    std::string user_input;
    std::getline(std::cin, user_input);
    std::vector<std::string> chunk;
    for (std::string::size_type fragment_group = 0, subject = 0; subject != std::string::npos; fragment_group = subject + 1) { subject = user_input.find(',', fragment_group); chunk.push_back(user_input.substr(fragment_group, subject == std::string::npos ? std::string::npos : subject - fragment_group)); }
    std::transform(chunk.begin(), chunk.end(), chunk.begin(), [](std::string draft) { draft.erase(0, draft.find_first_not_of(" \t")); draft.erase(draft.find_last_not_of(" \t") + 1); return draft; });
    std::string data = std::accumulate(std::next(chunk.begin()), chunk.end(), chunk.front(), [](const std::string &text_row, const std::string &_b) { return text_row + "," + _b; });
    char _dst[16];
    size_t _n = data.size();
    if (_n >= sizeof(_dst)) _n = sizeof(_dst) - 1;
    std::memcpy(_dst, data.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
}

int main(int argc, char **argv)
{
    create_prescriptions(argc, argv);
    return 0;
}
