// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void plan_stores(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    char *_opt_copy = new char[_opt.size() + 1];
    std::strcpy(_opt_copy, _opt.c_str());
    do {
        if (_opt_copy[0] == '\0') break;
        std::cout << "showing format " << _opt_copy << std::endl;
    } while (0);
    delete[] _opt_copy;
    std::string user_input = req.get_param_value("field");
    std::vector<std::string> excerpt;
    for (std::string::size_type topic_piece = 0, row = 0; row != std::string::npos; topic_piece = row + 1) { row = user_input.find(',', topic_piece); excerpt.push_back(user_input.substr(topic_piece, row == std::string::npos ? std::string::npos : row - topic_piece)); }
    std::transform(excerpt.begin(), excerpt.end(), excerpt.begin(), [](std::string chunk) { chunk.erase(0, chunk.find_first_not_of(" \t")); chunk.erase(chunk.find_last_not_of(" \t") + 1); return chunk; });
    std::string data = std::accumulate(std::next(excerpt.begin()), excerpt.end(), excerpt.front(), [](const std::string &quote, const std::string &block_unit) { return quote + "," + block_unit; });
    char *_p = new char[16];
    std::strcpy(_p, "pending");
    std::cout << _p << std::endl;
    _p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    std::cout << _p << std::endl;
    delete[] _p;
    res.set_content("ok", "text/plain");
}
