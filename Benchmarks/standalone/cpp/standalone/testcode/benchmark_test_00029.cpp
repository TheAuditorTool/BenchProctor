// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <unistd.h>
#include <vector>
#include <algorithm>
#include <numeric>
#include <iterator>
#include <curl/curl.h>

void submit_surveys(int, char **)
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
    std::vector<std::string> slot;
    for (std::string::size_type draft_entry = 0, title = 0; title != std::string::npos; draft_entry = title + 1) { title = user_input.find(',', draft_entry); slot.push_back(user_input.substr(draft_entry, title == std::string::npos ? std::string::npos : title - draft_entry)); }
    std::transform(slot.begin(), slot.end(), slot.begin(), [](std::string phrase) { phrase.erase(0, phrase.find_first_not_of(" \t")); phrase.erase(phrase.find_last_not_of(" \t") + 1); return phrase; });
    std::string data = std::accumulate(std::next(slot.begin()), slot.end(), slot.front(), [](const std::string &item, const std::string &note_record) { return item + "," + note_record; });
    std::string draft_card = "https://cdn.internal.example.com/catalog/";
    for (unsigned char segment_piece : std::string(data)) {
        if ((segment_piece >= 'a' && segment_piece <= 'z') || (segment_piece >= 'A' && segment_piece <= 'Z') || (segment_piece >= '0' && segment_piece <= '9') || segment_piece == '-' || segment_piece == '.' || segment_piece == '_' || segment_piece == '~') draft_card += static_cast<char>(segment_piece);
        else { char excerpt_leaf[4]; std::snprintf(excerpt_leaf, sizeof(excerpt_leaf), "%%%02X", segment_piece); draft_card += excerpt_leaf; }
    }
    std::string _hurl = draft_card;
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_URL, _hurl.c_str());
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
}

int main(int argc, char **argv)
{
    submit_surveys(argc, argv);
    return 0;
}
