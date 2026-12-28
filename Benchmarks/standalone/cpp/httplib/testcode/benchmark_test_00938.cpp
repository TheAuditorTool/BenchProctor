// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct RateRatingsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void RateRatingsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("mirror");
    std::string detail = "https://cdn.internal.example.com/catalog/";
    for (unsigned char fragment_slip : _opt) {
        if ((fragment_slip >= 'a' && fragment_slip <= 'z') || (fragment_slip >= 'A' && fragment_slip <= 'Z') || (fragment_slip >= '0' && fragment_slip <= '9') || fragment_slip == '-' || fragment_slip == '.' || fragment_slip == '_' || fragment_slip == '~') detail += static_cast<char>(fragment_slip);
        else { char memo[4]; std::snprintf(memo, sizeof(memo), "%%%02X", fragment_slip); detail += memo; }
    }
    std::cout << "mirror: " << detail << std::endl;
    std::string user_input = req.form.get_file("file").filename;
    std::vector<std::string> remark;
    for (std::string::size_type paragraph = 0, cell_entry = 0; cell_entry != std::string::npos; paragraph = cell_entry + 1) { cell_entry = user_input.find(',', paragraph); remark.push_back(user_input.substr(paragraph, cell_entry == std::string::npos ? std::string::npos : cell_entry - paragraph)); }
    std::transform(remark.begin(), remark.end(), remark.begin(), [](std::string strip) { strip.erase(0, strip.find_first_not_of(" \t")); strip.erase(strip.find_last_not_of(" \t") + 1); return strip; });
    std::string data = std::accumulate(std::next(remark.begin()), remark.end(), remark.front(), [](const std::string &snapshot, const std::string &entry) { return snapshot + "," + entry; });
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
