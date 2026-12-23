// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <curl/curl.h>

void plan_listings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string note = "https://cdn.internal.example.com/catalog/";
    for (unsigned char element_tile : std::string(user_input)) {
        if ((element_tile >= 'a' && element_tile <= 'z') || (element_tile >= 'A' && element_tile <= 'Z') || (element_tile >= '0' && element_tile <= '9') || element_tile == '-' || element_tile == '.' || element_tile == '_' || element_tile == '~') note += static_cast<char>(element_tile);
        else { char element[4]; std::snprintf(element, sizeof(element), "%%%02X", element_tile); note += element; }
    }
    std::string _hurl = note;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
