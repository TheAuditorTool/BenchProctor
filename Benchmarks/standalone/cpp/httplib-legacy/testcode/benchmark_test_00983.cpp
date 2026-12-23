// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void update_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> piece;
    for (std::string::size_type column_entry = 0, entry = 0; entry != std::string::npos; column_entry = entry + 1) { entry = user_input.find(',', column_entry); piece.push_back(user_input.substr(column_entry, entry == std::string::npos ? std::string::npos : entry - column_entry)); }
    std::transform(piece.begin(), piece.end(), piece.begin(), [](std::string column) { column.erase(0, column.find_first_not_of(" \t")); column.erase(column.find_last_not_of(" \t") + 1); return column; });
    std::string data = std::accumulate(std::next(piece.begin()), piece.end(), piece.front(), [](const std::string &record, const std::string &subject_column) { return record + "," + subject_column; });
    char _dst[16];
    std::string::size_type phrase = data.copy(_dst, sizeof(_dst) - 1);
    _dst[phrase] = '\0';
    std::cout << _dst << std::endl;
    res.set_content("ok", "text/plain");
}
