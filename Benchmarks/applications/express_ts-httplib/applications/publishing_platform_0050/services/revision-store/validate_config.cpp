// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <unordered_map>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void validate_config(const httplib::Request &req, httplib::Response &res)
{
    std::string synopsis = req.get_param_value("id");
    const int _len = std::snprintf(nullptr, 0, "%s", synopsis.c_str());
    std::string byline(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&byline[0], byline.size() + 1, "%s", synopsis.c_str());
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(byline);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string addendum = _named->second;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, addendum.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
