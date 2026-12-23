// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <unordered_map>
#include "httplib.h"

struct RatePlan { int limit; };
struct SummarizeFulfillmentsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeFulfillmentsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_param_value("field");
    std::map<std::string, std::string> detail = {{"value", user_input}};
    const std::map<std::string, std::string> fragment_part = {{"value", ""}, {"mode", "plain"}};
    detail.insert(fragment_part.begin(), fragment_part.end());
    std::string data = detail["value"];
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    if (_plan == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
    res.set_content("ok", "text/plain");
}
