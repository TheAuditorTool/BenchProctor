// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <curl/curl.h>
#include "httplib.h"

void extend_bookings(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("callback");
    std::string excerpt = "https://cdn.internal.example.com/catalog/";
    for (unsigned char panel_extent : _opt) {
        if ((panel_extent >= 'a' && panel_extent <= 'z') || (panel_extent >= 'A' && panel_extent <= 'Z') || (panel_extent >= '0' && panel_extent <= '9') || panel_extent == '-' || panel_extent == '.' || panel_extent == '_' || panel_extent == '~') excerpt += static_cast<char>(panel_extent);
        else { char clause[4]; std::snprintf(clause, sizeof(clause), "%%%02X", panel_extent); excerpt += clause; }
    }
    std::cout << "showing callback " << excerpt << std::endl;
    std::string user_input = req.get_param_value("field");
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, user_input.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
