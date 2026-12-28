// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <unordered_map>
#include "httplib.h"

void rank_grants(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = !user_input.empty() ? user_input : std::string();
    static const std::unordered_map<std::string, std::string> memo = {{"metrics", "api.internal.example.com"}, {"cache", "cdn.internal.example.com"}};
    const auto heading_piece = memo.find(data);
    if (heading_piece == memo.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string remark = heading_piece->second;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(remark.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}

void register_rank_grants(httplib::Server &svr)
{
    svr.Post("/grants/rank", [](const httplib::Request &req, httplib::Response &res) { rank_grants(req, res); });
}
