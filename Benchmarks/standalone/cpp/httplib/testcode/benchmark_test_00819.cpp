// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void tally_stores(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "format=" << _opt_text << '\n';
    std::string user_input = req.matches[1].str();
    std::vector<std::string> piece;
    for (std::string::size_type block_field = 0, notice = 0; notice != std::string::npos; block_field = notice + 1) { notice = user_input.find(',', block_field); piece.push_back(user_input.substr(block_field, notice == std::string::npos ? std::string::npos : notice - block_field)); }
    std::transform(piece.begin(), piece.end(), piece.begin(), [](std::string heading) { heading.erase(0, heading.find_first_not_of(" \t")); heading.erase(heading.find_last_not_of(" \t") + 1); return heading; });
    std::string data = std::accumulate(std::next(piece.begin()), piece.end(), piece.front(), [](const std::string &posting, const std::string &topic_batch) { return posting + "," + topic_batch; });
    char *_dst = new char[16];
    size_t outline = data.size();
    std::memcpy(_dst, data.c_str(), outline + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
