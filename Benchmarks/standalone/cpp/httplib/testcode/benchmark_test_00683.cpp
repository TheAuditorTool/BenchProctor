// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <algorithm>
#include <limits>
#include "httplib.h"

struct SummarizeProductsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeProductsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Cookie");
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const int sheet = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int column_batch = static_cast<int>(_parsed);
    int remark = column_batch * sheet;
    void *quote = nullptr;
    if (posix_memalign(&quote, 64, static_cast<std::size_t>(remark)) == 0) std::free(quote);
    res.set_content("ok", "text/plain");
}
