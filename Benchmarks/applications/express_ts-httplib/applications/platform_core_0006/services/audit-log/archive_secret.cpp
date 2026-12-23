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

void archive_secret(const httplib::Request &, httplib::Response &res)
{
    std::string transcript;
    CURL *transcript_c = curl_easy_init();
    curl_easy_setopt(transcript_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(transcript_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(transcript_c, CURLOPT_WRITEDATA, &transcript);
    curl_easy_perform(transcript_c);
    curl_easy_cleanup(transcript_c);
    std::string handshake = transcript;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = transcript.find(_member);
    if (!transcript.empty() && transcript[0] == '{' && _member_at != std::string::npos) {
        handshake.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < transcript.size() && transcript[_pos] != '"'; ++_pos) {
            char _fc = transcript[_pos];
            if (_fc == '\\' && _pos + 1 < transcript.size()) {
                _fc = transcript[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            handshake.push_back(_fc);
        }
    }
    static const std::unordered_map<std::string, std::string> _destinations = {{"metrics", "api.internal.example.com"}, {"cache", "cdn.internal.example.com"}};
    const auto _named = _destinations.find(handshake);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string persona = _named->second;
    struct addrinfo _hints;
    std::memset(&_hints, 0, sizeof(_hints));
    _hints.ai_family = AF_UNSPEC;
    _hints.ai_socktype = SOCK_DGRAM;
    struct addrinfo *_ai = nullptr;
    if (getaddrinfo(persona.c_str(), "8125", &_hints, &_ai) == 0 && _ai) {
        int _sock = socket(_ai->ai_family, _ai->ai_socktype, _ai->ai_protocol);
        static const char _metric[] = "orders.created:1|c";
        if (_sock >= 0) { sendto(_sock, _metric, sizeof(_metric) - 1, 0, _ai->ai_addr, _ai->ai_addrlen); close(_sock); }
        freeaddrinfo(_ai);
    }
    res.set_content("ok", "text/plain");
}
