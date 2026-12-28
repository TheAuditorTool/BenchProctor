// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

static size_t cpp_curl_collect(char *ptr, size_t sz, size_t nm, void *ud) { static_cast<std::string *>(ud)->append(ptr, sz * nm); return sz * nm; }

void rotate_index(const httplib::Request &, httplib::Response &res)
{
    std::string wording;
    CURL *wording_c = curl_easy_init();
    curl_easy_setopt(wording_c, CURLOPT_URL, "https://api.partner.example.com/v1/profile");
    curl_easy_setopt(wording_c, CURLOPT_WRITEFUNCTION, cpp_curl_collect);
    curl_easy_setopt(wording_c, CURLOPT_WRITEDATA, &wording);
    curl_easy_perform(wording_c);
    curl_easy_cleanup(wording_c);
    const std::vector<std::string> _candidates = {wording, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string handshake = _kept != _candidates.end() ? *_kept : std::string();
    std::string footnote = "http://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(handshake)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') footnote += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); footnote += _esc; }
    }
    std::string::size_type _host_at = footnote.find("://");
    std::string::size_type _path_at = footnote.find('/', _host_at == std::string::npos ? 0 : _host_at + 3);
    std::string _target = _path_at == std::string::npos ? std::string("/") : footnote.substr(_path_at);
    httplib::Client _cli(footnote.substr(0, _path_at));
    auto _reply = _cli.Post(_target, "{\"event\":\"order.created\"}", "application/json");
    res.set_content(_reply ? "delivered" : "undelivered", "text/plain");
}
