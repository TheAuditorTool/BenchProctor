// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

struct Payload { std::string value; };

void load_receipt(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.form.get_field("multipart_field");
    Payload _pd{tagline};
    std::string bulletin = _pd.value;
    std::string _hurl = bulletin;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
