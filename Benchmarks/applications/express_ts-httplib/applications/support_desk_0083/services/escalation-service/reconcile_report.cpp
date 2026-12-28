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

void reconcile_report(const httplib::Request &req, httplib::Response &res)
{
    std::string snippet = req.get_header_value("Accept");
    const int _len = std::snprintf(nullptr, 0, "%s", snippet.c_str());
    std::string grievance(_len > 0 ? static_cast<std::string::size_type>(_len) : 0, '\0');
    if (_len > 0) std::snprintf(&grievance[0], grievance.size() + 1, "%s", snippet.c_str());
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, grievance.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
