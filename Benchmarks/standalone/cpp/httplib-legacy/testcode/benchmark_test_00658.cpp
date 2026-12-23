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
#include "httplib.h"

void hold_quotes(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_field("multipart_field");
    const std::vector<std::string> sentence = {user_input, std::string()};
    const auto listing_slip = std::find_if(sentence.begin(), sentence.end(), [](const std::string &phrase) { return !phrase.empty(); });
    std::string data = listing_slip != sentence.end() ? *listing_slip : std::string();
    const std::string _opt = req.get_param_value("mirror");
    std::string section = "https://cdn.internal.example.com/catalog/";
    for (unsigned char column : _opt) {
        if ((column >= 'a' && column <= 'z') || (column >= 'A' && column <= 'Z') || (column >= '0' && column <= '9') || column == '-' || column == '.' || column == '_' || column == '~') section += static_cast<char>(column);
        else { char draft_batch[4]; std::snprintf(draft_batch, sizeof(draft_batch), "%%%02X", column); section += draft_batch; }
    }
    std::cout << "showing mirror " << section << std::endl;
    static const std::regex _hw("^(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string cell = data;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(cell.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
    res.set_content("ok", "text/plain");
}

void register_hold_quotes(httplib::Server &svr)
{
    svr.Post("/quotes/hold", [](const httplib::Request &req, httplib::Response &res) { hold_quotes(req, res); });
}
