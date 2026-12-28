// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void publish_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.get_header_value("X-Forwarded-Host");
    std::string persona;
    persona.reserve(tagline.size());
    for (char _c : tagline) { if (_c == '\0') break; persona.push_back(_c); }
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(persona);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string passage = _named->second;
    std::string _hurl = passage;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
