// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

struct RatePlan { int limit; };
struct EstimateArticlesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateArticlesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    int _limit = 0;
    if (_plan != nullptr) _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
    res.set_content("ok", "text/plain");
}
