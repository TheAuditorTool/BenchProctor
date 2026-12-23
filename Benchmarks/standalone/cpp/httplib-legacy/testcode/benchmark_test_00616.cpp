// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void close_promotions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> part;
    for (std::string::size_type cell_piece = 0, remark = 0; remark != std::string::npos; cell_piece = remark + 1) { remark = user_input.find(',', cell_piece); part.push_back(user_input.substr(cell_piece, remark == std::string::npos ? std::string::npos : remark - cell_piece)); }
    std::transform(part.begin(), part.end(), part.begin(), [](std::string notice) { notice.erase(0, notice.find_first_not_of(" \t")); notice.erase(notice.find_last_not_of(" \t") + 1); return notice; });
    std::string data = std::accumulate(std::next(part.begin()), part.end(), part.front(), [](const std::string &piece, const std::string &topic_row) { return piece + "," + topic_row; });
    std::cerr << "login attempt user=" << data << std::endl;
    res.set_content("ok", "text/plain");
}

void register_close_promotions(httplib::Server &svr)
{
    svr.Post("/promotions/close", [](const httplib::Request &req, httplib::Response &res) { close_promotions(req, res); });
}
