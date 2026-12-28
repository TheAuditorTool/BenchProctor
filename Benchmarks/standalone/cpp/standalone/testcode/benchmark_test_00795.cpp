// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>
#include <curl/curl.h>

void plan_guests(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_ORIGIN");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string listing = "https://cdn.internal.example.com/catalog/";
    for (unsigned char sentence_panel : _opt) {
        if ((sentence_panel >= 'a' && sentence_panel <= 'z') || (sentence_panel >= 'A' && sentence_panel <= 'Z') || (sentence_panel >= '0' && sentence_panel <= '9') || sentence_panel == '-' || sentence_panel == '.' || sentence_panel == '_' || sentence_panel == '~') listing += static_cast<char>(sentence_panel);
        else { char slot[4]; std::snprintf(slot, sizeof(slot), "%%%02X", sentence_panel); listing += slot; }
    }
    std::cout << "return address=" << listing << '\n';
    static const std::regex _hw("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) return;
    std::string field_extent = data;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, field_extent.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    plan_guests(argc, argv);
    return 0;
}
