// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include <curl/curl.h>
#include "httplib.h"

struct Payload { std::string value; };

void detail_deliveries(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    Payload _pd{user_input};
    std::string data = _pd.value;
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string arg = data;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, arg.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
