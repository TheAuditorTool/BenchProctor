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

void restore_kits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::vector<std::string> caption;
    for (std::string::size_type excerpt_field = 0, phrase = 0; phrase != std::string::npos; excerpt_field = phrase + 1) { phrase = user_input.find(',', excerpt_field); caption.push_back(user_input.substr(excerpt_field, phrase == std::string::npos ? std::string::npos : phrase - excerpt_field)); }
    std::transform(caption.begin(), caption.end(), caption.begin(), [](std::string heading) { heading.erase(0, heading.find_first_not_of(" \t")); heading.erase(heading.find_last_not_of(" \t") + 1); return heading; });
    std::string data = std::accumulate(std::next(caption.begin()), caption.end(), caption.front(), [](const std::string &fragment, const std::string &_b) { return fragment + "," + _b; });
    std::tm _when = {};
    const char *_rest = strptime(data.c_str(), "%Y-%m-%d", &_when);
    if (_rest == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::fputs(_rest, stdout);
    std::putchar('\n');
    res.set_content("ok", "text/plain");
}
