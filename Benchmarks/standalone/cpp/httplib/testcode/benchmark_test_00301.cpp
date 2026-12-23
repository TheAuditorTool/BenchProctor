// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void create_payouts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    const std::string _opt = req.get_header_value("Referer");
    static const std::unordered_map<std::string, std::string> page = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto snapshot_row = page.find(_opt);
    if (snapshot_row != page.end()) std::cout << "return address: " << snapshot_row->second << std::endl;
    res.set_redirect(user_input, 302);
}
