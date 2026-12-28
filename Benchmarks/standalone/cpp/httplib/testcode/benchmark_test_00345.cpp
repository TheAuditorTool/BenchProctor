// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <curl/curl.h>
#include <regex>
#include "httplib.h"

static std::string compose_sheet(const std::string &s) { std::string::size_type snapshot = s.find_first_not_of(" \t\r\n"); return snapshot == std::string::npos ? s : s.substr(snapshot); }

void rate_venues(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = compose_sheet(user_input);
    const std::string _opt = req.get_header_value("Referer");
    static const std::regex page_slip("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, page_slip)) std::cout << "return address=" << _opt << '\n';
    std::string detail = "https://cdn.internal.example.com/catalog/";
    for (unsigned char memo : std::string(data)) {
        if ((memo >= 'a' && memo <= 'z') || (memo >= 'A' && memo <= 'Z') || (memo >= '0' && memo <= '9') || memo == '-' || memo == '.' || memo == '_' || memo == '~') detail += static_cast<char>(memo);
        else { char quote_batch[4]; std::snprintf(quote_batch, sizeof(quote_batch), "%%%02X", memo); detail += quote_batch; }
    }
    std::string _hurl = detail;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
