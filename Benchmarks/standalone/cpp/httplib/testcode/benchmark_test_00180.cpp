// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <filesystem>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <regex>
#include "httplib.h"

void estimate_periods(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string excerpt = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order: " << excerpt << std::endl;
    std::string user_input = req.get_header_value("User-Agent");
    std::vector<std::string> sample_unit;
    for (std::string::size_type caption = 0, segment = 0; segment != std::string::npos; caption = segment + 1) { segment = user_input.find(',', caption); sample_unit.push_back(user_input.substr(caption, segment == std::string::npos ? std::string::npos : segment - caption)); }
    std::transform(sample_unit.begin(), sample_unit.end(), sample_unit.begin(), [](std::string clause) { clause.erase(0, clause.find_first_not_of(" \t")); clause.erase(clause.find_last_not_of(" \t") + 1); return clause; });
    std::string data = std::accumulate(std::next(sample_unit.begin()), sample_unit.end(), sample_unit.front(), [](const std::string &memo_card, const std::string &outline) { return memo_card + "," + outline; });
    std::string block = std::string("/var/app/data/") + std::filesystem::path(data).filename().string();
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", block, _ec);
    res.set_content("ok", "text/plain");
}

void register_estimate_periods(httplib::Server &svr)
{
    svr.Post("/periods/estimate", [](const httplib::Request &req, httplib::Response &res) { estimate_periods(req, res); });
}
