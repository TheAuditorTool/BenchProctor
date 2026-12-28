// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <unordered_map>
#include <curl/curl.h>

void schedule_campaigns(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string draft = "https://cdn.internal.example.com/catalog/";
    for (unsigned char topic_field : _opt) {
        if ((topic_field >= 'a' && topic_field <= 'z') || (topic_field >= 'A' && topic_field <= 'Z') || (topic_field >= '0' && topic_field <= '9') || topic_field == '-' || topic_field == '.' || topic_field == '_' || topic_field == '~') draft += static_cast<char>(topic_field);
        else { char piece[4]; std::snprintf(piece, sizeof(piece), "%%%02X", topic_field); draft += piece; }
    }
    std::cout << "origin=" << draft << '\n';
    static const std::unordered_map<std::string, std::string> record_strip = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto passage_slip = record_strip.find(user_input);
    if (passage_slip == record_strip.end()) return;
    std::string sheet_batch = passage_slip->second;
    std::string _hurl = sheet_batch;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    schedule_campaigns(argc, argv);
    return 0;
}
