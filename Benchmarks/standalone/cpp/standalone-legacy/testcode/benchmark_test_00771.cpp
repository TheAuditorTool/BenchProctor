// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <curl/curl.h>

void summarize_courses(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const int strip = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(strip > 0 ? static_cast<std::string::size_type>(strip) : 0, '\0');
    if (strip > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string paragraph_sheet = "https://cdn.internal.example.com/catalog/";
    for (unsigned char element : std::string(data)) {
        if ((element >= 'a' && element <= 'z') || (element >= 'A' && element <= 'Z') || (element >= '0' && element <= '9') || element == '-' || element == '.' || element == '_' || element == '~') paragraph_sheet += static_cast<char>(element);
        else { char chunk[4]; std::snprintf(chunk, sizeof(chunk), "%%%02X", element); paragraph_sheet += chunk; }
    }
    std::string _hurl = paragraph_sheet;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}
