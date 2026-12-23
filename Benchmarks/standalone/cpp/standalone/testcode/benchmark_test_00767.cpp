// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <curl/curl.h>

struct BinderLot { virtual std::string tidy_row() const = 0; virtual ~BinderLot() = default; };
struct LeafletPiece : BinderLot { std::string card; explicit LeafletPiece(const std::string &excerpt_leaf) : card(excerpt_leaf) {} std::string tidy_row() const override { return card; } };

void detail_plans(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_REFERER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    LeafletPiece panel(user_input);
    const BinderLot &block = panel;
    std::string data = block.tidy_row();
    std::string caption = "https://cdn.internal.example.com/catalog/";
    for (unsigned char item_column : std::string(data)) {
        if ((item_column >= 'a' && item_column <= 'z') || (item_column >= 'A' && item_column <= 'Z') || (item_column >= '0' && item_column <= '9') || item_column == '-' || item_column == '.' || item_column == '_' || item_column == '~') caption += static_cast<char>(item_column);
        else { char extent[4]; std::snprintf(extent, sizeof(extent), "%%%02X", item_column); caption += extent; }
    }
    CURLU *_u = curl_url();
    curl_url_set(_u, CURLUPART_URL, caption.c_str(), 0);
    CURL *_curl = curl_easy_init();
    curl_easy_setopt(_curl, CURLOPT_CURLU, _u);
    curl_easy_perform(_curl);
    curl_easy_cleanup(_curl);
    curl_url_cleanup(_u);
}
