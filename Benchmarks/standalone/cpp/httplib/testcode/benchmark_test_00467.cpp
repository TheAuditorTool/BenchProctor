// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include "httplib.h"

void notify_deposits(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string::size_type detail = user_input.size();
    while (detail > 0 && (user_input[detail - 1] == ' ' || user_input[detail - 1] == '\t')) --detail;
    std::string data = user_input.substr(0, detail);
    char *_p = static_cast<char *>(std::malloc(data.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, data.c_str(), data.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *remark_part = static_cast<char *>(std::malloc(_keep + 1));
    if (remark_part == nullptr) { std::free(_p); return; }
    std::memcpy(remark_part, _p, _keep);
    remark_part[_keep] = '\0';
    std::free(_p);
    std::cout.write(remark_part, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(remark_part);
    res.set_content("ok", "text/plain");
}

void register_notify_deposits(httplib::Server &svr)
{
    svr.Post("/deposits/notify", [](const httplib::Request &req, httplib::Response &res) { notify_deposits(req, res); });
}
