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

void activate_timesheets(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    const std::string caption = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(config|data|index|schema)$")) ? _opt : std::string("config");
    std::cout << "sort order: " << caption << std::endl;
    std::string user_input = req.get_header_value("User-Agent");
    std::vector<std::string> draft_strip;
    for (std::string::size_type outline = 0, notice = 0; notice != std::string::npos; outline = notice + 1) { notice = user_input.find(',', outline); draft_strip.push_back(user_input.substr(outline, notice == std::string::npos ? std::string::npos : notice - outline)); }
    std::transform(draft_strip.begin(), draft_strip.end(), draft_strip.begin(), [](std::string block) { block.erase(0, block.find_first_not_of(" \t")); block.erase(block.find_last_not_of(" \t") + 1); return block; });
    std::string data = std::accumulate(std::next(draft_strip.begin()), draft_strip.end(), draft_strip.front(), [](const std::string &portion_entry, const std::string &excerpt) { return portion_entry + "," + excerpt; });
    std::string segment = std::string("/var/app/data/") + data;
    std::error_code _ec;
    std::filesystem::rename("/var/app/staging/upload.part", segment, _ec);
    res.set_content("ok", "text/plain");
}
