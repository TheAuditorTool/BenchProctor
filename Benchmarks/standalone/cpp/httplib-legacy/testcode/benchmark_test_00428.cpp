// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

void list_tickets(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    std::string data = user_input;
    data.erase(std::remove(data.begin(), data.end(), '\0'), data.end());
    const std::string _opt = req.get_header_value("Referer");
    std::string memo_column = "https://cdn.internal.example.com/catalog/";
    for (unsigned char posting_field : _opt) {
        if ((posting_field >= 'a' && posting_field <= 'z') || (posting_field >= 'A' && posting_field <= 'Z') || (posting_field >= '0' && posting_field <= '9') || posting_field == '-' || posting_field == '.' || posting_field == '_' || posting_field == '~') memo_column += static_cast<char>(posting_field);
        else { char content_extent[4]; std::snprintf(content_extent, sizeof(content_extent), "%%%02X", posting_field); memo_column += content_extent; }
    }
    std::cout << "showing return address " << memo_column << std::endl;
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string notice_sheet = data;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(notice_sheet.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
    res.set_content("ok", "text/plain");
}
