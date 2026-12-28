// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void track_campaigns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::vector<std::string> fragment;
    for (std::string::size_type listing_tile = 0, remark = 0; remark != std::string::npos; listing_tile = remark + 1) { remark = user_input.find(',', listing_tile); fragment.push_back(user_input.substr(listing_tile, remark == std::string::npos ? std::string::npos : remark - listing_tile)); }
    std::transform(fragment.begin(), fragment.end(), fragment.begin(), [](std::string caption) { caption.erase(0, caption.find_first_not_of(" \t")); caption.erase(caption.find_last_not_of(" \t") + 1); return caption; });
    std::string data = std::accumulate(std::next(fragment.begin()), fragment.end(), fragment.front(), [](const std::string &listing, const std::string &_b) { return listing + "," + _b; });
    std::string::size_type _start = 0;
    while (_start <= data.size()) {
        std::string::size_type _end = data.find(',', _start);
        if (_end == std::string::npos) _end = data.size();
        char *_item = new char[_end - _start + 1];
        std::memcpy(_item, data.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] != '\0') { std::cout << _item << std::endl; delete[] _item; }
    }
}

int main(int argc, char **argv)
{
    track_campaigns(argc, argv);
    return 0;
}
