// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <map>
#include <curl/curl.h>
#include "httplib.h"

void load_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("Authorization");
    const std::map<std::string, std::string> _lookup = {{"value", memo}};
    const auto _found_value = _lookup.find("value");
    std::string gauge = _found_value != _lookup.end() ? _found_value->second : std::string();
    std::string cohort = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(gauge)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') cohort += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); cohort += _esc; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, cohort.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
