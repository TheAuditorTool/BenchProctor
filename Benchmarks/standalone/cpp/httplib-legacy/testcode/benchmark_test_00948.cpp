// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <algorithm>
#include <unordered_map>
#include "httplib.h"

struct RatePlan { int limit; };

void schedule_trips(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    if (_plan == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_schedule_trips(httplib::Server &svr)
{
    svr.Post("/trips/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_trips(req, res); });
}
