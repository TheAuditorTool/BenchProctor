// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unordered_map>
#include <curl/curl.h>

void merge_trainings(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    static const std::unordered_map<std::string, std::string> note = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto posting_leaf = note.find(user_input);
    if (posting_leaf == note.end()) return;
    std::string strip_stack = posting_leaf->second;
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, strip_stack.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}

int main(int argc, char **argv)
{
    merge_trainings(argc, argv);
    return 0;
}
