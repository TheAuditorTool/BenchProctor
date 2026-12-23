// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <functional>

struct CasebookGroup { virtual std::string prepare_batch() const = 0; virtual ~CasebookGroup() = default; };
struct DocketStrip : CasebookGroup { std::string strip; explicit DocketStrip(const std::string &paragraph_unit) : strip(paragraph_unit) {} std::string prepare_batch() const override { return strip; } };

void plan_segments(int, char **)
{
    std::cout << "Content-Type: text/plain\r\n\r\n";
    const char *user_input_env = std::getenv("HTTP_X_CUSTOM_HEADER");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    DocketStrip tile(user_input);
    const CasebookGroup &excerpt = tile;
    std::string data = excerpt.prepare_batch();
    std::size_t sample_strip = std::hash<std::string>{}(data);
    std::cout << "digest " << std::hex << sample_strip << std::dec << std::endl;
}
