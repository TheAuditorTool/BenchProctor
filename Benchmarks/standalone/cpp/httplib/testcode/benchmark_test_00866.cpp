// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstring>
#include <unistd.h>
#include <sys/socket.h>
#include <netdb.h>
#include <regex>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include "httplib.h"

struct ActivateAssetsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ActivateAssetsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("mirror");
    std::string paragraph = "https://cdn.internal.example.com/catalog/";
    for (unsigned char snapshot_group : _opt) {
        if ((snapshot_group >= 'a' && snapshot_group <= 'z') || (snapshot_group >= 'A' && snapshot_group <= 'Z') || (snapshot_group >= '0' && snapshot_group <= '9') || snapshot_group == '-' || snapshot_group == '.' || snapshot_group == '_' || snapshot_group == '~') paragraph += static_cast<char>(snapshot_group);
        else { char strip[4]; std::snprintf(strip, sizeof(strip), "%%%02X", snapshot_group); paragraph += strip; }
    }
    std::cout << "mirror: " << paragraph << std::endl;
    std::string user_input = req.form.get_file("file").filename;
    std::vector<std::string> memo;
    for (std::string::size_type remark = 0, piece_tile = 0; piece_tile != std::string::npos; remark = piece_tile + 1) { piece_tile = user_input.find(',', remark); memo.push_back(user_input.substr(remark, piece_tile == std::string::npos ? std::string::npos : piece_tile - remark)); }
    std::transform(memo.begin(), memo.end(), memo.begin(), [](std::string detail) { detail.erase(0, detail.find_first_not_of(" \t")); detail.erase(detail.find_last_not_of(" \t") + 1); return detail; });
    std::string data = std::accumulate(std::next(memo.begin()), memo.end(), memo.front(), [](const std::string &snapshot, const std::string &segment_strip) { return snapshot + "," + segment_strip; });
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string column_unit = data;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(column_unit.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}
