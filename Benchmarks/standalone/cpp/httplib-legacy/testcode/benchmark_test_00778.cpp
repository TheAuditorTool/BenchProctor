// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <unordered_map>
#include "httplib.h"

struct RatePlan { int limit; };
struct ActivatePromotionsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivatePromotionsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    int _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
    res.set_content("ok", "text/plain");
}
