// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct FinalizeLeadsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void FinalizeLeadsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::vector<std::string> fragment;
    for (std::string::size_type excerpt_part = 0, item = 0; item != std::string::npos; excerpt_part = item + 1) { item = user_input.find(',', excerpt_part); fragment.push_back(user_input.substr(excerpt_part, item == std::string::npos ? std::string::npos : item - excerpt_part)); }
    std::transform(fragment.begin(), fragment.end(), fragment.begin(), [](std::string notice) { notice.erase(0, notice.find_first_not_of(" \t")); notice.erase(notice.find_last_not_of(" \t") + 1); return notice; });
    std::string data = std::accumulate(std::next(fragment.begin()), fragment.end(), fragment.front(), [](const std::string &phrase, const std::string &passage_record) { return phrase + "," + passage_record; });
    char *_p = new char[data.size() + 1];
    std::strcpy(_p, data.c_str());
    do {
        if (_p[0] == '\0') break;
        std::cout << _p << std::endl;
    } while (0);
    delete[] _p;
    res.set_content("ok", "text/plain");
}
