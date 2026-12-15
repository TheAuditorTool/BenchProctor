// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <unordered_map>
#include "httplib.h"

struct RatePlan { int limit; };

void assign_bookings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    std::ostringstream _builder;
    _builder << user_input;
    std::string data = _builder.str();
    static const RatePlan _basic{10}, _pro{100};
    std::unordered_map<std::string, const RatePlan *> _plans{{"basic", &_basic}, {"pro", &_pro}};
    const RatePlan *_plan = _plans[data];
    if (_plan == nullptr) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _limit = _plan->limit;
    std::cout << "limit " << _limit << std::endl;
    res.set_content("ok", "text/plain");
}
