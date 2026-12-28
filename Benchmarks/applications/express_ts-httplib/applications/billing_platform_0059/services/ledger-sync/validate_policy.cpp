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

struct Payload { std::string value; };

void validate_policy(const httplib::Request &req, httplib::Response &res)
{
    std::string wording = req.get_param_value("id");
    Payload _pd{wording};
    std::string remittance = _pd.value;
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(remittance);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string dunning = _named->second;
    std::string _hurl = dunning;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
