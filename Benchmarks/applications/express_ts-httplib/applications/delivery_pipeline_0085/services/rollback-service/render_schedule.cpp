// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void render_schedule(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.body;
    std::string::size_type _trim_end = tagline.size();
    while (_trim_end > 0 && (tagline[_trim_end - 1] == ' ' || tagline[_trim_end - 1] == '\t')) --_trim_end;
    std::string notice = tagline.substr(0, _trim_end);
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(notice);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string paragraph = _named->second;
    std::string _hurl = paragraph;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
