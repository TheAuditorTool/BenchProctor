// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <stdexcept>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void publish_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("Accept");
    std::string grievance;
    try { grievance = note.substr(note.find_first_not_of(" \t")); } catch (const std::out_of_range &) { grievance.clear(); }
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (grievance.size() > 2048 || !std::regex_match(grievance, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string inquiry = grievance;
    std::string _hurl = inquiry;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
