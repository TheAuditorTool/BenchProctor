// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void track_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> paragraph;
    for (std::string::size_type block_page = 0, block = 0; block != std::string::npos; block_page = block + 1) { block = user_input.find(',', block_page); paragraph.push_back(user_input.substr(block_page, block == std::string::npos ? std::string::npos : block - block_page)); }
    std::transform(paragraph.begin(), paragraph.end(), paragraph.begin(), [](std::string summary) { summary.erase(0, summary.find_first_not_of(" \t")); summary.erase(summary.find_last_not_of(" \t") + 1); return summary; });
    std::string data = std::accumulate(std::next(paragraph.begin()), paragraph.end(), paragraph.front(), [](const std::string &excerpt, const std::string &_b) { return excerpt + "," + _b; });
    const std::string _opt = req.get_param_value("sort");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "sort order=" << _opt_text.data() << '\n';
    char *_dst = new char[16];
    std::strcpy(_dst, data.c_str());
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
