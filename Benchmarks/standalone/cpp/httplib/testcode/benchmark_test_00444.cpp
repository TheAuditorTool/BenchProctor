// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <map>
#include <unordered_map>
#include "httplib.h"

struct RatePlan { int limit; };

void duplicate_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::map<std::string, std::string> excerpt = {{"value", user_input}};
    const auto subject_line = excerpt.find("value");
    std::string data = subject_line != excerpt.end() ? subject_line->second : std::string();
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    int _limit = _plan ? _plan->limit : 0;
    std::cout << "limit " << _limit << std::endl;
    res.set_content("ok", "text/plain");
}

void register_duplicate_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/duplicate/(.+)", [](const httplib::Request &req, httplib::Response &res) { duplicate_subscriptions(req, res); });
}
