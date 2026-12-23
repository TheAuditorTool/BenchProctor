// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <curl/curl.h>

void update_appointments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string chunk = "https://cdn.internal.example.com/catalog/";
    for (unsigned char note_page : _opt) {
        if ((note_page >= 'a' && note_page <= 'z') || (note_page >= 'A' && note_page <= 'Z') || (note_page >= '0' && note_page <= '9') || note_page == '-' || note_page == '.' || note_page == '_' || note_page == '~') chunk += static_cast<char>(note_page);
        else { char strip[4]; std::snprintf(strip, sizeof(strip), "%%%02X", note_page); chunk += strip; }
    }
    std::cout << "showing origin " << chunk << std::endl;
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char element : user_input) { if (element == '\0') break; data.push_back(element); }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, data.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
