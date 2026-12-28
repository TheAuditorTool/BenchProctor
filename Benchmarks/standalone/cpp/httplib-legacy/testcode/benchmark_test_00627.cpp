// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <vector>
#include <algorithm>
#include <limits>
#include "httplib.h"

void close_contracts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.matches[1].str();
    const std::vector<std::string> snapshot = {user_input, std::string()};
    const auto topic_piece = std::find_if(snapshot.begin(), snapshot.end(), [](const std::string &content) { return !content.empty(); });
    std::string data = topic_piece != snapshot.end() ? *topic_piece : std::string();
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int _req = static_cast<int>(_parsed);
    int _alloc = _req + 1;
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
    res.set_content("ok", "text/plain");
}

void register_close_contracts(httplib::Server &svr)
{
    svr.Post("/contracts/close/(.+)", [](const httplib::Request &req, httplib::Response &res) { close_contracts(req, res); });
}
