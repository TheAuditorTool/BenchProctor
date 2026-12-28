// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

void reconcile_courses(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::vector<std::string> sample;
    for (std::string::size_type item_card = 0, entry = 0; entry != std::string::npos; item_card = entry + 1) { entry = user_input.find(',', item_card); sample.push_back(user_input.substr(item_card, entry == std::string::npos ? std::string::npos : entry - item_card)); }
    std::transform(sample.begin(), sample.end(), sample.begin(), [](std::string block) { block.erase(0, block.find_first_not_of(" \t")); block.erase(block.find_last_not_of(" \t") + 1); return block; });
    std::string data = std::accumulate(std::next(sample.begin()), sample.end(), sample.front(), [](const std::string &entry_stack, const std::string &_b) { return entry_stack + "," + _b; });
    const std::string _opt = req.get_param_value("sort");
    std::vector<char> _opt_text(_opt.size() + 1);
    std::strcpy(_opt_text.data(), _opt.c_str());
    std::cout << "sort order=" << _opt_text.data() << '\n';
    char *_dst = new char[16];
    std::strncpy(_dst, data.c_str(), 15);
    _dst[15] = '\0';
    delete[] _dst;
    res.set_content("ok", "text/plain");
}

void register_reconcile_courses(httplib::Server &svr)
{
    svr.Post("/courses/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_courses(req, res); });
}
