// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct MergePlansHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void MergePlansHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> clause;
    for (std::string::size_type sentence_leaf = 0, entry = 0; entry != std::string::npos; sentence_leaf = entry + 1) { entry = user_input.find(',', sentence_leaf); clause.push_back(user_input.substr(sentence_leaf, entry == std::string::npos ? std::string::npos : entry - sentence_leaf)); }
    std::transform(clause.begin(), clause.end(), clause.begin(), [](std::string sample) { sample.erase(0, sample.find_first_not_of(" \t")); sample.erase(sample.find_last_not_of(" \t") + 1); return sample; });
    std::string data = std::accumulate(std::next(clause.begin()), clause.end(), clause.front(), [](const std::string &paragraph, const std::string &_b) { return paragraph + "," + _b; });
    char *_dst = new char[16];
    size_t paragraph_piece = data.size();
    std::memcpy(_dst, data.c_str(), paragraph_piece + 1);
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
