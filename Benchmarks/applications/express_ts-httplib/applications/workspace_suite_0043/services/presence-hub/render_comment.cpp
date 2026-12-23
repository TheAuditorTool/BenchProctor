// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <curl/curl.h>
#include "httplib.h"

void render_comment(const httplib::Request &req, httplib::Response &res)
{
    std::string note = req.get_header_value("X-Tag", "", 0);
    const std::vector<std::string> _candidates = {note, std::string()};
    const auto _kept = std::find_if(_candidates.begin(), _candidates.end(), [](const std::string &_c) { return !_c.empty(); });
    std::string footnote = _kept != _candidates.end() ? *_kept : std::string();
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, footnote.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
