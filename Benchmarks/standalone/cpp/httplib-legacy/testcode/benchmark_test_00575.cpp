// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <functional>
#include <vector>
#include <algorithm>
#include "httplib.h"

void review_surveys(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    const std::vector<std::string> page = {user_input, std::string()};
    const auto block_batch = std::find_if(page.begin(), page.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string data = block_batch != page.end() ? *block_batch : std::string();
    std::size_t element = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << element << std::dec << std::endl;
    res.set_content("ok", "text/plain");
}

void register_review_surveys(httplib::Server &svr)
{
    svr.Post("/surveys/review", [](const httplib::Request &req, httplib::Response &res) { review_surveys(req, res); });
}
