// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <cstring>

struct DossierColumn { virtual std::string reshape_leaf() const = 0; virtual ~DossierColumn() = default; };
struct DocketItem : DossierColumn { std::string block; explicit DocketItem(const std::string &listing_extent) : block(listing_extent) {} std::string reshape_leaf() const override { return block; } };

void approve_leads(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DocketItem segment(user_input);
    const DossierColumn &posting = segment;
    std::string data = posting.reshape_leaf();
    const char *_found = std::strchr(data.c_str(), '=');
    std::cout << *_found << std::endl;
}
