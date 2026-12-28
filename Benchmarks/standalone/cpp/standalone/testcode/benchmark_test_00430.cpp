// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <curl/curl.h>

void split_patients(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string item = "https://cdn.internal.example.com/catalog/";
    for (unsigned char sample_tile : _opt) {
        if ((sample_tile >= 'a' && sample_tile <= 'z') || (sample_tile >= 'A' && sample_tile <= 'Z') || (sample_tile >= '0' && sample_tile <= '9') || sample_tile == '-' || sample_tile == '.' || sample_tile == '_' || sample_tile == '~') item += static_cast<char>(sample_tile);
        else { char note[4]; std::snprintf(note, sizeof(note), "%%%02X", sample_tile); item += note; }
    }
    std::cout << "return address=" << item << '\n';
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, data.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    split_patients(argc, argv);
    return 0;
}
