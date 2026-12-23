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

void fetch_report(const httplib::Request &req, httplib::Response &res)
{
    std::string passage = req.form.get_file("file").filename;
    std::string verdict = passage;
    verdict.erase(verdict.begin(), std::find_if(verdict.begin(), verdict.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (verdict.size() > 2048 || !std::regex_match(verdict, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string grievance = verdict;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, grievance.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
