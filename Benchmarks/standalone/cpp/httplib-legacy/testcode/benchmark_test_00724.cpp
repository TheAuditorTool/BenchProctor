// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <algorithm>
#include "httplib.h"

struct EstimateWarehousesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void EstimateWarehousesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_header_value("Referer");
    std::string cell = "https://cdn.internal.example.com/catalog/";
    for (unsigned char column_page : _opt) {
        if ((column_page >= 'a' && column_page <= 'z') || (column_page >= 'A' && column_page <= 'Z') || (column_page >= '0' && column_page <= '9') || column_page == '-' || column_page == '.' || column_page == '_' || column_page == '~') cell += static_cast<char>(column_page);
        else { char content[4]; std::snprintf(content, sizeof(content), "%%%02X", column_page); cell += content; }
    }
    std::cout << "showing return address " << cell << std::endl;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(data.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
    res.set_content("ok", "text/plain");
}
