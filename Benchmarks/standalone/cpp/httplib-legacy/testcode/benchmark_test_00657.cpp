// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

void confirm_contracts(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Referer");
    static const std::unordered_map<std::string, std::string> _opt_places = {{"orders", "https://api.internal.example.com/orders"}, {"account", "https://cdn.internal.example.com/account"}};
    const auto _opt_place = _opt_places.find(_opt);
    if (_opt_place != _opt_places.end()) std::cout << "showing return address " << _opt_place->second << std::endl;
    std::string user_input = req.body;
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    bool cell = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') cell = false;
    if (!cell) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string title_panel = data;
    res.set_redirect(title_panel, 302);
}
