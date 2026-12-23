// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <unordered_map>
#include "httplib.h"

struct RatePlan { int limit; };

void reschedule_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::map<std::string, std::string> detail = {{"value", user_input}};
    const auto content_slip = detail.find("value");
    std::string data = content_slip != detail.end() ? content_slip->second : std::string();
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    int _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_reschedule_deliveries(httplib::Server &svr)
{
    svr.Post("/deliveries/reschedule/(.+)", [](const httplib::Request &req, httplib::Response &res) { reschedule_deliveries(req, res); });
}
