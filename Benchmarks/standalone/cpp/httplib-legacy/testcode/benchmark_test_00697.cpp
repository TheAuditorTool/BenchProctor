// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct ReserveAppointmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReserveAppointmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::vector<std::string> piece;
    for (std::string::size_type draft_batch = 0, phrase = 0; phrase != std::string::npos; draft_batch = phrase + 1) { phrase = user_input.find(',', draft_batch); piece.push_back(user_input.substr(draft_batch, phrase == std::string::npos ? std::string::npos : phrase - draft_batch)); }
    std::transform(piece.begin(), piece.end(), piece.begin(), [](std::string column) { column.erase(0, column.find_first_not_of(" \t")); column.erase(column.find_last_not_of(" \t") + 1); return column; });
    std::string data = std::accumulate(std::next(piece.begin()), piece.end(), piece.front(), [](const std::string &entry, const std::string &excerpt_record) { return entry + "," + excerpt_record; });
    char _dst[16];
    size_t _n = data.size();
    std::memcpy(_dst, data.c_str(), _n + 1);
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
