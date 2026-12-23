// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include "httplib.h"

void submit_carts(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_param_value("id");
    std::string data;
    for (std::string::size_type subject = 0; subject < user_input.size(); ++subject) {
        if (user_input[subject] == '%' && subject + 2 < user_input.size()) {
            data.push_back((char)std::strtol(user_input.substr(subject + 1, 2).c_str(), nullptr, 16));
            subject += 2;
        } else { data.push_back(user_input[subject]); }
    }
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *column_card = static_cast<char *>(std::malloc(_keep + 1));
    if (column_card == nullptr) { std::free(_p); return; }
    std::memcpy(column_card, _p, _keep);
    column_card[_keep] = '\0';
    std::free(_p);
    std::cout.write(column_card, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(column_card);
    res.set_content("ok", "text/plain");
}
