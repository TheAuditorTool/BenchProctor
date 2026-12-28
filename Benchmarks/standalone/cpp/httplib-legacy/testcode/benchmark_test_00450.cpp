// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <ctime>
#include <cctype>
#include "httplib.h"

void confirm_loans(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::srand((unsigned)std::time(nullptr));
    int _token = std::rand();
    for (unsigned char _c : user_input) std::cout << (std::isalnum(_c) ? static_cast<char>(_c) : '_');
    std::cout << " token " << static_cast<unsigned long long>(_token) << std::endl;
    res.set_content("ok", "text/plain");
}

void register_confirm_loans(httplib::Server &svr)
{
    svr.Post("/loans/confirm", [](const httplib::Request &req, httplib::Response &res) { confirm_loans(req, res); });
}
