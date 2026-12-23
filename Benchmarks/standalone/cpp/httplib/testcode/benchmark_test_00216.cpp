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

void detail_leads(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::vector<std::string> sample;
    for (std::string::size_type text_column = 0, slot = 0; slot != std::string::npos; text_column = slot + 1) { slot = user_input.find(',', text_column); sample.push_back(user_input.substr(text_column, slot == std::string::npos ? std::string::npos : slot - text_column)); }
    std::transform(sample.begin(), sample.end(), sample.begin(), [](std::string posting) { posting.erase(0, posting.find_first_not_of(" \t")); posting.erase(posting.find_last_not_of(" \t") + 1); return posting; });
    std::string data = std::accumulate(std::next(sample.begin()), sample.end(), sample.front(), [](const std::string &cell, const std::string &title_field) { return cell + "," + title_field; });
    const std::string _opt = req.get_header_value("X-Client-Id");
    char _opt_text[24];
    std::snprintf(_opt_text, sizeof(_opt_text), "%s", _opt.c_str());
    std::cout << "showing client " << _opt_text << std::endl;
    char _dst[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
