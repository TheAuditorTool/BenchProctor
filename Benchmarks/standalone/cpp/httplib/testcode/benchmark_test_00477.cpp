// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <curl/curl.h>
#include <regex>
#include "httplib.h"

static std::string compose_tile(const std::string &s) { std::string::size_type paragraph = s.find_first_not_of(" \t\r\n"); return paragraph == std::string::npos ? s : s.substr(paragraph); }

void price_parcels(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    std::string data = compose_tile(user_input);
    const std::string _opt = req.get_header_value("Referer");
    static const std::regex item_block("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, item_block)) std::cout << "return address=" << _opt << '\n';
    std::string _hurl = data;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    res.set_content("ok", "text/plain");
}
