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

void reconcile_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("Authorization");
    std::string remittance;
    switch (memo.empty() ? '\0' : memo[0]) {
        case '\0':
            remittance.clear();
            break;
        default:
            remittance = memo;
            break;
    }
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(remittance);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string dunning = _named->second;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, dunning.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
