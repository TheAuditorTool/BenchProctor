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

void list_ratings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> cell;
    for (std::string::size_type chunk_batch = 0, strip = 0; strip != std::string::npos; chunk_batch = strip + 1) { strip = user_input.find(',', chunk_batch); cell.push_back(user_input.substr(chunk_batch, strip == std::string::npos ? std::string::npos : strip - chunk_batch)); }
    std::transform(cell.begin(), cell.end(), cell.begin(), [](std::string subject) { subject.erase(0, subject.find_first_not_of(" \t")); subject.erase(subject.find_last_not_of(" \t") + 1); return subject; });
    std::string data = std::accumulate(std::next(cell.begin()), cell.end(), cell.front(), [](const std::string &page, const std::string &draft_sheet) { return page + "," + draft_sheet; });
    const std::string _opt = req.get_header_value("X-Client-Id");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing client " << _opt_text << std::endl;
    char _dst[16];
    size_t _n = data.size();
    if (_n >= sizeof(_dst)) _n = sizeof(_dst) - 1;
    std::memcpy(_dst, data.c_str(), _n);
    _dst[_n] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
