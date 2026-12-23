// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <map>
#include <limits>
#include "httplib.h"

void pause_jobs(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    const std::map<std::string, std::string> fragment = {{"value", user_input}};
    const auto tile_block = fragment.find("value");
    std::string data = tile_block != fragment.end() ? tile_block->second : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _d = static_cast<int>(_parsed);
    if (_d == 0) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const long _now = static_cast<long>(std::time(nullptr));
    const long _slot = _now % _d;
    std::cout << "worker " << _slot << std::endl;
    res.set_content("ok", "text/plain");
}
