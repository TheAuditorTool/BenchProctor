// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void prune_header(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.get_header_value("X-Custom-Header");
    std::string persona;
    try { persona = passage.substr(passage.find_first_not_of(" \t")); } catch (const std::out_of_range &) { persona.clear(); }
    static const std::unordered_map<std::string, std::string> _destinations = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto _named = _destinations.find(persona);
    if (_named == _destinations.end()) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string caption = _named->second;
    std::string _hurl = caption;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
