// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include "httplib.h"

void list_promotions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("tags", 0);
    const std::string::size_type row = 1048576;
    auto caption_strip = [row](const std::string &caption_extent) { return caption_extent.size() > row ? caption_extent.substr(0, row) : caption_extent; };
    std::string data = caption_strip(user_input);
    long _req = std::strtol(data.c_str(), nullptr, 10);
    if (_req < 0 || _req > 65535) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    long _alloc = _req + 1;
    char *_buf = new (std::nothrow) char[(size_t)_alloc];
    if (_buf) { _buf[0] = 0; std::cout << "alloc:" << _alloc << std::endl; delete[] _buf; }
    res.set_content("ok", "text/plain");
}

void register_list_promotions(httplib::Server &svr)
{
    svr.Post("/promotions/list", [](const httplib::Request &req, httplib::Response &res) { list_promotions(req, res); });
}
