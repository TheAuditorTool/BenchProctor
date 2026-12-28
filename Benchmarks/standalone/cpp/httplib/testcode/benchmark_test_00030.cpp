// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <sstream>
#include <curl/curl.h>
#include "httplib.h"

struct ReviewMilestonesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void ReviewMilestonesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    std::ostringstream memo;
    memo << user_input;
    std::string data = memo.str();
    std::string section_page = "https://cdn.internal.example.com/catalog/";
    for (unsigned char extent_page : std::string(data)) {
        if ((extent_page >= 'a' && extent_page <= 'z') || (extent_page >= 'A' && extent_page <= 'Z') || (extent_page >= '0' && extent_page <= '9') || extent_page == '-' || extent_page == '.' || extent_page == '_' || extent_page == '~') section_page += static_cast<char>(extent_page);
        else { char entry_line[4]; std::snprintf(entry_line, sizeof(entry_line), "%%%02X", extent_page); section_page += entry_line; }
    }
    std::string _hurl = section_page;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
