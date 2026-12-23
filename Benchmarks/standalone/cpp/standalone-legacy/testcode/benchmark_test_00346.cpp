// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <curl/curl.h>

void settle_balances(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string chunk = "https://cdn.internal.example.com/catalog/";
    for (unsigned char piece_group : _opt) {
        if ((piece_group >= 'a' && piece_group <= 'z') || (piece_group >= 'A' && piece_group <= 'Z') || (piece_group >= '0' && piece_group <= '9') || piece_group == '-' || piece_group == '.' || piece_group == '_' || piece_group == '~') chunk += static_cast<char>(piece_group);
        else { char note[4]; std::snprintf(note, sizeof(note), "%%%02X", piece_group); chunk += note; }
    }
    std::cout << "showing origin " << chunk << std::endl;
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char element : user_input) { if (element == '\0') break; data.push_back(element); }
    std::string segment = "https://cdn.internal.example.com/catalog/";
    for (unsigned char element : std::string(data)) {
        if ((element >= 'a' && element <= 'z') || (element >= 'A' && element <= 'Z') || (element >= '0' && element <= '9') || element == '-' || element == '.' || element == '_' || element == '~') segment += static_cast<char>(element);
        else { char note_batch[4]; std::snprintf(note_batch, sizeof(note_batch), "%%%02X", element); segment += note_batch; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, segment.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
