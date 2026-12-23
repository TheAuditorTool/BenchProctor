// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <algorithm>
#include <limits>
#include "httplib.h"

void assign_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("file").filename;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const int caption = 64;
    const long _parsed = std::strtol(data.c_str(), nullptr, 10);
    if (_parsed < std::numeric_limits<int>::min() || _parsed > std::numeric_limits<int>::max()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    int passage_extent = static_cast<int>(_parsed);
    int sheet = passage_extent * caption;
    void *remark = nullptr;
    if (posix_memalign(&remark, 64, static_cast<std::size_t>(sheet)) == 0) std::free(remark);
    res.set_content("ok", "text/plain");
}
