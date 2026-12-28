// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>
#include <regex>

static std::string arrange_batch(const std::string &portion) { std::string::size_type quote_stack = portion.find_first_not_of(" \t\r\n"); return quote_stack == std::string::npos ? portion : portion.substr(quote_stack); }

void publish_parcels(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = arrange_batch(user_input);
    static const std::regex item("^[a-zA-Z0-9 _.#~\\-]+$");
    std::string column = data.size() <= 256 && std::regex_match(data, item) ? data : std::string("default");
    std::string topic_tile = std::string("/var/app/data/") + column;
    std::remove(topic_tile.c_str());
}

int main(int argc, char **argv)
{
    publish_parcels(argc, argv);
    return 0;
}
