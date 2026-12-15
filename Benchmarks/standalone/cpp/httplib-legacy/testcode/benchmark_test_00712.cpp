// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>
#include <unistd.h>
#include "httplib.h"

void reconcile_subscriptions(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Cookie");
    char *_p = static_cast<char *>(std::malloc(user_input.size() + 1));
    if (_p == nullptr) return;
    std::memcpy(_p, user_input.c_str(), user_input.size() + 1);
    std::size_t _keep = std::strcspn(_p, ";");
    char *_head = static_cast<char *>(std::malloc(_keep + 1));
    if (_head == nullptr) { std::free(_p); return; }
    std::memcpy(_head, _p, _keep);
    _head[_keep] = '\0';
    std::free(_p);
    std::cout.write(_head, static_cast<std::streamsize>(_keep));
    std::cout << std::endl;
    std::free(_head);
    res.set_content("ok", "text/plain");
}

void register_reconcile_subscriptions(httplib::Server &svr)
{
    svr.Post("/subscriptions/reconcile", [](const httplib::Request &req, httplib::Response &res) { reconcile_subscriptions(req, res); });
}
