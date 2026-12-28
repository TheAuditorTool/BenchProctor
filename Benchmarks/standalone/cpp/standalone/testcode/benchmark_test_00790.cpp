// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <memory>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>

void split_positions(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    std::vector<std::string> remark;
    for (std::string::size_type draft_group = 0, listing = 0; listing != std::string::npos; draft_group = listing + 1) { listing = user_input.find(',', draft_group); remark.push_back(user_input.substr(draft_group, listing == std::string::npos ? std::string::npos : listing - draft_group)); }
    std::transform(remark.begin(), remark.end(), remark.begin(), [](std::string content_leaf) { content_leaf.erase(0, content_leaf.find_first_not_of(" \t")); content_leaf.erase(content_leaf.find_last_not_of(" \t") + 1); return content_leaf; });
    std::string data = std::accumulate(std::next(remark.begin()), remark.end(), remark.front(), [](const std::string &paragraph_column, const std::string &_b) { return paragraph_column + "," + _b; });
    std::string::size_type _start = 0;
    while (_start <= data.size()) {
        std::string::size_type _end = data.find(',', _start);
        if (_end == std::string::npos) _end = data.size();
        std::unique_ptr<char[]> _item(new char[_end - _start + 1]);
        std::memcpy(_item.get(), data.data() + _start, _end - _start);
        _item[_end - _start] = '\0';
        _start = _end + 1;
        if (_item[0] == '\0') continue;
        std::cout << _item.get() << std::endl;
    }
}

int main(int argc, char **argv)
{
    split_positions(argc, argv);
    return 0;
}
