// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct UpdateRentalsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UpdateRentalsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::vector<std::string> chunk;
    for (std::string::size_type subject_row = 0, strip = 0; strip != std::string::npos; subject_row = strip + 1) { strip = user_input.find(',', subject_row); chunk.push_back(user_input.substr(subject_row, strip == std::string::npos ? std::string::npos : strip - subject_row)); }
    std::transform(chunk.begin(), chunk.end(), chunk.begin(), [](std::string element) { element.erase(0, element.find_first_not_of(" \t")); element.erase(element.find_last_not_of(" \t") + 1); return element; });
    std::string data = std::accumulate(std::next(chunk.begin()), chunk.end(), chunk.front(), [](const std::string &clause, const std::string &row_line) { return clause + "," + row_line; });
    char *_dst = new char[32];
    if (data.size() < 32 - 5) std::sprintf(_dst, "user=%s", data.c_str()); else _dst[0] = '\0';
    std::cout << _dst << std::endl;
    delete[] _dst;
    res.set_content("ok", "text/plain");
}
