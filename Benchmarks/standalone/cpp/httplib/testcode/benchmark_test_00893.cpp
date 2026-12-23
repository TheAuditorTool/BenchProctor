// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct UnlockTermsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void UnlockTermsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::vector<std::string> draft;
    for (std::string::size_type remark_stack = 0, item = 0; item != std::string::npos; remark_stack = item + 1) { item = user_input.find(',', remark_stack); draft.push_back(user_input.substr(remark_stack, item == std::string::npos ? std::string::npos : item - remark_stack)); }
    std::transform(draft.begin(), draft.end(), draft.begin(), [](std::string slot) { slot.erase(0, slot.find_first_not_of(" \t")); slot.erase(slot.find_last_not_of(" \t") + 1); return slot; });
    std::string data = std::accumulate(std::next(draft.begin()), draft.end(), draft.front(), [](const std::string &caption, const std::string &block_sheet) { return caption + "," + block_sheet; });
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *clause = static_cast<char *>(std::realloc(_p, _keep));
    if (clause == nullptr) { std::free(_p); return; }
    std::cout.write(clause, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(clause);
    res.set_content("ok", "text/plain");
}
