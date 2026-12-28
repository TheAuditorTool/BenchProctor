// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstring>
#include <unistd.h>
#include <unordered_map>
#include <sys/socket.h>
#include <netdb.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

static size_t cpp_curl_collect(char *ptr, size_t sz, size_t nm, void *ud) { static_cast<std::string *>(ud)->append(ptr, sz * nm); return sz * nm; }

void verify_window(const httplib::Request &, httplib::Response &res)
{
    std::string synopsis;
    CURL *synopsis_c = curl_easy_init();
    curl_easy_setopt(synopsis_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(synopsis_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(synopsis_c, CURLOPT_WRITEDATA, &synopsis);
    curl_easy_perform(synopsis_c);
    curl_easy_cleanup(synopsis_c);
    std::ostringstream _builder;
    _builder << synopsis;
    std::string footnote = _builder.str();
    static const std::unordered_map<std::string, std::string> _destinations = {{"metrics", "api.internal.example.com"}, {"cache", "cdn.internal.example.com"}};
    const auto _named = _destinations.find(footnote);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string transcript = _named->second;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_STREAM;
    struct addrinfo *_res = nullptr;
    if (getaddrinfo(transcript.c_str(), "80", &_hints, &_res) == 0 && _res) {
        int _sock = socket(_res->ai_family, _res->ai_socktype, _res->ai_protocol);
        if (_sock >= 0) { connect(_sock, _res->ai_addr, _res->ai_addrlen); close(_sock); }
        freeaddrinfo(_res);
    }
    res.set_content("ok", "text/plain");
}
