// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct RatePlan { int limit; };
struct EstimateCoursesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateCoursesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Authorization");
    const std::string::size_type column = 1048576;
    auto passage_leaf = [column](const std::string &portion) { return portion.size() > column ? portion.substr(0, column) : portion; };
    std::string data = passage_leaf(user_input);
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    if (_plan == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
    res.set_content("ok", "text/plain");
}
