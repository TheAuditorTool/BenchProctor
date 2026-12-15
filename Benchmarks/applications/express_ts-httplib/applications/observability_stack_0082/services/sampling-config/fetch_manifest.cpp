// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <stdexcept>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void fetch_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.get_header_value("Accept");
    std::string gauge;
    try { gauge = citation.substr(citation.find_first_not_of(" \t")); } catch (const std::out_of_range &) { gauge.clear(); }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, gauge.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
