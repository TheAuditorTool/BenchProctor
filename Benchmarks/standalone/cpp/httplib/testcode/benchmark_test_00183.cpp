// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <sstream>
#include <cctype>
#include "httplib.h"

void rate_budgets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::ostringstream sentence;
    sentence << user_input;
    std::string data = sentence.str();
    std::srand((unsigned)std::time(nullptr));
    int draft_field = std::rand();
    for (unsigned char _c : data) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << draft_field << std::endl;
    res.set_content("ok", "text/plain");
}

void register_rate_budgets(httplib::Server &svr)
{
    svr.Post("/budgets/rate", [](const httplib::Request &req, httplib::Response &res) { rate_budgets(req, res); });
}
