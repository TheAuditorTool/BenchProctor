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

void enrich_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string caption = req.matches[1].str();
    std::string synopsis = caption;
    synopsis.erase(synopsis.begin(), std::find_if(synopsis.begin(), synopsis.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string snippet = "https://cdn.internal.example.com/catalog/";
    for (unsigned char _c : std::string(synopsis)) {
        if ((_c >= 'a' && _c <= 'z') || (_c >= 'A' && _c <= 'Z') || (_c >= '0' && _c <= '9') || _c == '-' || _c == '.' || _c == '_' || _c == '~') snippet += static_cast<char>(_c);
        else { char _esc[4]; std::snprintf(_esc, sizeof(_esc), "%%%02X", _c); snippet += _esc; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, snippet.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
