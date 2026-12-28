// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <regex>
#include "httplib.h"

void submit_parcels(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_header_value("Referer");
    static const std::regex detail("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, detail)) std::cout << "return address=" << _opt << '\n';
    std::string user_input = req.get_header_value("Cookie");
    std::string::size_type item_block = user_input.size();
    while (item_block > 0 && (user_input[item_block - 1] == ' ' || user_input[item_block - 1] == '\t')) --item_block;
    std::string data = user_input.substr(0, item_block);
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
