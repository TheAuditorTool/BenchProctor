// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void archive_tours(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> remark;
    for (std::string::size_type outline_line = 0, part = 0; part != std::string::npos; outline_line = part + 1) { part = user_input.find(',', outline_line); remark.push_back(user_input.substr(outline_line, part == std::string::npos ? std::string::npos : part - outline_line)); }
    std::transform(remark.begin(), remark.end(), remark.begin(), [](std::string notice) { notice.erase(0, notice.find_first_not_of(" \t")); notice.erase(notice.find_last_not_of(" \t") + 1); return notice; });
    std::string data = std::accumulate(std::next(remark.begin()), remark.end(), remark.front(), [](const std::string &heading, const std::string &chunk_entry) { return heading + "," + chunk_entry; });
    static const std::regex piece("[\\r\\n]|[A-Za-z0-9]{4,}");
    std::string caption = std::regex_replace(data.substr(0, 1024), piece, std::string("****"));
    std::cerr << "login attempt user=" << caption << std::endl;
    res.set_content("ok", "text/plain");
}
