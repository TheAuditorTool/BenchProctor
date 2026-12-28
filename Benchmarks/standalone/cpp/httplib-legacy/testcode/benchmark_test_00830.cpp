// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct TallyBranchesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void TallyBranchesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::vector<std::string> extent;
    for (std::string::size_type section_row = 0, quote = 0; quote != std::string::npos; section_row = quote + 1) { quote = user_input.find(',', section_row); extent.push_back(user_input.substr(section_row, quote == std::string::npos ? std::string::npos : quote - section_row)); }
    std::transform(extent.begin(), extent.end(), extent.begin(), [](std::string strip) { strip.erase(0, strip.find_first_not_of(" \t")); strip.erase(strip.find_last_not_of(" \t") + 1); return strip; });
    std::string data = std::accumulate(std::next(extent.begin()), extent.end(), extent.front(), [](const std::string &notice, const std::string &text_block) { return notice + "," + text_block; });
    const std::string _opt = req.get_param_value("sort");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "sort order=" << _opt_text.data() << '\n';
    static const char page[] = "greeting: ";
    std::vector<char> _dst(sizeof(page) + data.size());
    std::memcpy(_dst.data(), page, sizeof(page));
    std::strcat(_dst.data(), data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
