// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <curl/curl.h>

void unlock_teams(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("QUERY_STRING");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    data.reserve(user_input.size());
    for (char element_entry : user_input) { if (element_entry == '\0') break; data.push_back(element_entry); }
    std::string segment_group = "https://cdn.internal.example.com/catalog/";
    for (unsigned char element_entry : std::string(data)) {
        if ((element_entry >= 'a' && element_entry <= 'z') || (element_entry >= 'A' && element_entry <= 'Z') || (element_entry >= '0' && element_entry <= '9') || element_entry == '-' || element_entry == '.' || element_entry == '_' || element_entry == '~') segment_group += static_cast<char>(element_entry);
        else { char heading_item[4]; std::snprintf(heading_item, sizeof(heading_item), "%%%02X", element_entry); segment_group += heading_item; }
    }
    std::string _hurl = segment_group;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    unlock_teams(argc, argv);
    return 0;
}
