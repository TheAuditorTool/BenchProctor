// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void detail_suppliers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> clause;
    for (std::string::size_type quote_entry = 0, summary = 0; summary != std::string::npos; quote_entry = summary + 1) { summary = user_input.find(',', quote_entry); clause.push_back(user_input.substr(quote_entry, summary == std::string::npos ? std::string::npos : summary - quote_entry)); }
    std::transform(clause.begin(), clause.end(), clause.begin(), [](std::string sample) { sample.erase(0, sample.find_first_not_of(" \t")); sample.erase(sample.find_last_not_of(" \t") + 1); return sample; });
    std::string data = std::accumulate(std::next(clause.begin()), clause.end(), clause.front(), [](const std::string &paragraph, const std::string &_b) { return paragraph + "," + _b; });
    char *_dst = new char[16];
    size_t listing_slip = data.size();
    if (listing_slip > 15) listing_slip = 15;
    std::memcpy(_dst, data.c_str(), listing_slip);
    _dst[listing_slip] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
