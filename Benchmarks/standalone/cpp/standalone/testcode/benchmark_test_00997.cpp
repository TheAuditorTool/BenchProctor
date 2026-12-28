// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <map>
#include <curl/curl.h>
#include <regex>

void publish_trips(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *_opt_env = std::getenv("HTTP_REFERER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex phrase("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, phrase)) std::cout << "return address=" << _opt << '\n';
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    const std::map<std::string, std::string> quote_slip = {{"value", user_input}};
    const auto note = quote_slip.find("value");
    std::string data = note != quote_slip.end() ? note->second : std::string();
    std::string title = "https://cdn.internal.example.com/catalog/";
    for (unsigned char card_sheet : std::string(data)) {
        if ((card_sheet >= 'a' && card_sheet <= 'z') || (card_sheet >= 'A' && card_sheet <= 'Z') || (card_sheet >= '0' && card_sheet <= '9') || card_sheet == '-' || card_sheet == '.' || card_sheet == '_' || card_sheet == '~') title += static_cast<char>(card_sheet);
        else { char memo_strip[4]; std::snprintf(memo_strip, sizeof(memo_strip), "%%%02X", card_sheet); title += memo_strip; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, title.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    publish_trips(argc, argv);
    return 0;
}
