// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include <stdexcept>
#include "httplib.h"

void schedule_milestones(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const int _rec_size = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _count = static_cast<int>(_parsed);
    const long long strip_page = static_cast<long long>(_count) * _rec_size;
    if (strip_page <= 0 || strip_page > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const int _bytes = static_cast<int>(strip_page);
    char *_recs = new (std::nothrow) char[(size_t)_bytes];
    delete[] _recs;
    res.set_content("ok", "text/plain");
}

void register_schedule_milestones(httplib::Server &svr)
{
    svr.Post("/milestones/schedule", [](const httplib::Request &req, httplib::Response &res) { schedule_milestones(req, res); });
}
