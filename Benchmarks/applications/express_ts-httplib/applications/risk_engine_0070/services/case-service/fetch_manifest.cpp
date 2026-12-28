// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include <curl/curl.h>
#include "httplib.h"

void fetch_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_param_value("field");
    const std::map<std::string, std::string> _lookup = {{"value", footnote}};
    const auto _found_value = _lookup.find("value");
    std::string verdict = _found_value != _lookup.end() ? _found_value->second : std::string();
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(verdict);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string grievance = _named->second;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, grievance.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
