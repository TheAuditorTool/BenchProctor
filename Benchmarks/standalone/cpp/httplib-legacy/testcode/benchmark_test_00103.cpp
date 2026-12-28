// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <limits>
#include <vector>
#include <algorithm>
#include "httplib.h"

void publish_vehicles(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> detail = {user_input, std::string()};
    const auto piece_record = std::find_if(detail.begin(), detail.end(), [](const std::string &posting) { return !posting.empty(); });
    std::string data = piece_record != detail.end() ? *piece_record : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _req = static_cast<int>(_parsed);
    const long long panel_item = static_cast<long long>(_req) + 1LL;
    if (panel_item <= 0 || panel_item > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    const int _alloc = static_cast<int>(panel_item);
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
    res.set_content("ok", "text/plain");
}

void register_publish_vehicles(httplib::Server &svr)
{
    svr.Post("/vehicles/publish/(.+)", [](const httplib::Request &req, httplib::Response &res) { publish_vehicles(req, res); });
}
