// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include "httplib.h"

void suspend_listings(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Custom-Header");
    std::string::size_type sentence = user_input.size();
    while (sentence > 0 && (user_input[sentence - 1] == ' ' || user_input[sentence - 1] == '\t')) --sentence;
    std::string data = user_input.substr(0, sentence);
    const std::string _opt = req.get_param_value("callback");
    std::string title_panel = "https://cdn.internal.example.com/catalog/";
    for (unsigned char snapshot : _opt) {
        if ((snapshot >= 'a' && snapshot <= 'z') || (snapshot >= 'A' && snapshot <= 'Z') || (snapshot >= '0' && snapshot <= '9') || snapshot == '-' || snapshot == '.' || snapshot == '_' || snapshot == '~') title_panel += static_cast<char>(snapshot);
        else { char column[4]; std::snprintf(column, sizeof(column), "%%%02X", snapshot); title_panel += column; }
    }
    std::cout << "showing callback " << title_panel << std::endl;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(data.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}
