// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <curl/curl.h>

void plan_trips(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    switch (user_input.empty() ? '\0' : user_input[0]) {
        case '\0':
            data.clear();
            break;
        default:
            data = user_input;
            break;
    }
    std::string panel = "https://cdn.internal.example.com/catalog/";
    for (unsigned char remark_page : std::string(data)) {
        if ((remark_page >= 'a' && remark_page <= 'z') || (remark_page >= 'A' && remark_page <= 'Z') || (remark_page >= '0' && remark_page <= '9') || remark_page == '-' || remark_page == '.' || remark_page == '_' || remark_page == '~') panel += static_cast<char>(remark_page);
        else { char extent[4]; std::snprintf(extent, sizeof(extent), "%%%02X", remark_page); panel += extent; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, panel.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
