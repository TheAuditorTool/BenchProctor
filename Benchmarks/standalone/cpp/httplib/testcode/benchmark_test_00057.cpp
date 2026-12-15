// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct RatePlan { int limit; };
struct Payload { std::string value; };

void hold_badges(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Tag", "", 0);
    Payload _pd{user_input};
    std::string data = _pd.value;
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    int _limit = _plan ? _plan->limit : 0;
    std::cout << "limit " << _limit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_hold_badges(httplib::Server &svr)
{
    svr.Post("/badges/hold", [](const httplib::Request &req, httplib::Response &res) { hold_badges(req, res); });
}
