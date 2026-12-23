// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <vector>
#include <algorithm>
#include "httplib.h"

void prioritize_claims(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::vector<std::string> part = {user_input, std::string()};
    const auto subject_stack = std::find_if(part.begin(), part.end(), [](const std::string &piece) { return !piece.empty(); });
    std::string data = subject_stack != part.end() ? *subject_stack : std::string();
    static const std::regex _re("^[a-zA-Z0-9 _.%\\-]+$");
    std::string heading = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::cerr << "login attempt user=" << heading << std::endl;
    res.set_content("ok", "text/plain");
}

void register_prioritize_claims(httplib::Server &svr)
{
    svr.Post("/claims/prioritize", [](const httplib::Request &req, httplib::Response &res) { prioritize_claims(req, res); });
}
