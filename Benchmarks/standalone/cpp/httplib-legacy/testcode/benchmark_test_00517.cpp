// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>
#include <curl/curl.h>
#include "httplib.h"

void duplicate_loans(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("callback");
    std::string part = "https://cdn.internal.example.com/catalog/";
    for (unsigned char outline_group : _opt) {
        if ((outline_group >= 'a' && outline_group <= 'z') || (outline_group >= 'A' && outline_group <= 'Z') || (outline_group >= '0' && outline_group <= '9') || outline_group == '-' || outline_group == '.' || outline_group == '_' || outline_group == '~') part += static_cast<char>(outline_group);
        else { char summary_field[4]; std::snprintf(summary_field, sizeof(summary_field), "%%%02X", outline_group); part += summary_field; }
    }
    std::cout << "showing callback " << part << std::endl;
    std::string user_input = req.get_param_value("field");
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (user_input.size() > 2048 || !std::regex_match(user_input, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string block_panel = user_input;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, block_panel.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
    res.set_content("ok", "text/plain");
}

void register_duplicate_loans(httplib::Server &svr)
{
    svr.Post("/loans/duplicate", [](const httplib::Request &req, httplib::Response &res) { duplicate_loans(req, res); });
}
