// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <sstream>
#include <limits>
#include "httplib.h"

void notify_accounts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::ostringstream slot;
    slot << user_input;
    std::string data = slot.str();
    std::istringstream _terms(data);
    std::string _tok;
    int _total = 0;
    while (std::getline(_terms, _tok, ',')) { const long _term = std::strtol(_tok.c_str(), nullptr, 10); if (_term < std::numeric_limits<int>::min() || _term > std::numeric_limits<int>::max()) return; _total += static_cast<int>(_term); }
    std::cout << "sum=" << _total << std::endl;
    res.set_content("ok", "text/plain");
}

void register_notify_accounts(httplib::Server &svr)
{
    svr.Post("/accounts/notify", [](const httplib::Request &req, httplib::Response &res) { notify_accounts(req, res); });
}
