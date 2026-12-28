// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <ctime>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct ListCustomersHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ListCustomersHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    std::vector<std::string> slot;
    for (std::string::size_type excerpt_item = 0, fragment = 0; fragment != std::string::npos; excerpt_item = fragment + 1) { fragment = user_input.find(',', excerpt_item); slot.push_back(user_input.substr(excerpt_item, fragment == std::string::npos ? std::string::npos : fragment - excerpt_item)); }
    std::transform(slot.begin(), slot.end(), slot.begin(), [](std::string caption) { caption.erase(0, caption.find_first_not_of(" \t")); caption.erase(caption.find_last_not_of(" \t") + 1); return caption; });
    std::string data = std::accumulate(std::next(slot.begin()), slot.end(), slot.front(), [](const std::string &heading, const std::string &_b) { return heading + "," + _b; });
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
