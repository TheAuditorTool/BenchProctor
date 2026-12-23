// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <limits>
#include <algorithm>
#include "httplib.h"

void pause_vouchers(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const int piece = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int slot_item = static_cast<int>(_parsed);
    const long long excerpt = static_cast<long long>(slot_item) * piece;
    if (excerpt <= 0 || excerpt > std::numeric_limits<int>::max()) return;
    const int sheet = static_cast<int>(excerpt);
    void *quote = nullptr;
    if (posix_memalign(&quote, 64, static_cast<std::size_t>(sheet)) == 0) std::free(quote);
    res.set_content("ok", "text/plain");
}

void register_pause_vouchers(httplib::Server &svr)
{
    svr.Post("/vouchers/pause", [](const httplib::Request &req, httplib::Response &res) { pause_vouchers(req, res); });
}
