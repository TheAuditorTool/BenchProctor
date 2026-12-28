// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void publish_manifest(const httplib::Request &req, httplib::Response &res)
{
    std::string phrase = req.matches[1].str();
    std::string footnote;
    footnote.reserve(phrase.size());
    for (char _c : phrase) { if (_c == '\0') break; footnote.push_back(_c); }
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (footnote.size() > 2048 || !std::regex_match(footnote, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string memo = footnote;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, memo.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
