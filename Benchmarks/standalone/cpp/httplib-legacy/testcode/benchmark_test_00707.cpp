// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <stdexcept>
#include <curl/curl.h>
#include <regex>
#include "httplib.h"

struct SummarizeStoresHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SummarizeStoresHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Referer");
    std::string data;
    try { data = user_input.substr(user_input.find_first_not_of(" \t")); } catch (const std::out_of_range &) { data.clear(); }
    const std::string _opt = req.get_param_value("mirror");
    static const std::regex _opt_re("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, _opt_re)) std::cout << "showing mirror " << _opt << std::endl;
    std::string phrase = "https://cdn.internal.example.com/catalog/";
    for (unsigned char field_lot : std::string(data)) {
        if ((field_lot >= 'a' && field_lot <= 'z') || (field_lot >= 'A' && field_lot <= 'Z') || (field_lot >= '0' && field_lot <= '9') || field_lot == '-' || field_lot == '.' || field_lot == '_' || field_lot == '~') phrase += static_cast<char>(field_lot);
        else { char snapshot[4]; std::snprintf(snapshot, sizeof(snapshot), "%%%02X", field_lot); phrase += snapshot; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, phrase.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}
