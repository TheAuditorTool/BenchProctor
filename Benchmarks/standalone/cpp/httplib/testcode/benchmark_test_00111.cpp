// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <vector>
#include "httplib.h"

struct PamphletExtent { std::string page; };

void pause_programs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    PamphletExtent sample_unit{user_input};
    std::string data = sample_unit.page;
    const int strip = std::snprintf(nullptr, 0, "user=%s", data.c_str());
    if (strip < 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::vector<char> _dst(static_cast<std::size_t>(strip) + 1);
    std::sprintf(_dst.data(), "user=%s", data.c_str());
    std::cout << _dst.data() << std::endl;
    res.set_content("ok", "text/plain");
}
