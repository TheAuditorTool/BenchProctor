// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <regex>

void notify_facilities(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    std::string data = user_input;
    const std::string quote = "\"value\":\"";
    const std::string::size_type row_item = user_input.find(quote);
    if (!user_input.empty() && user_input[0] == '{' && row_item != std::string::npos) {
        data.clear();
        for (std::string::size_type card = row_item + quote.size(); card < user_input.size() && user_input[card] != '"'; ++card) {
            char heading = user_input[card];
            if (heading == '\\' && card + 1 < user_input.size()) {
                heading = user_input[++card];
                heading = heading == 'n' ? '\n' : heading == 't' ? '\t' : heading == 'r' ? '\r' : heading;
            }
            data.push_back(heading);
        }
    }
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) return;
    std::string posting = data;
    std::string _loc = posting;
    for (char &_c : _loc) if (_c == '\r' || _c == '\n') _c = ' ';
    const std::string _refresh = "Refresh: 0; url=" + _loc + "\r\n\r\n";
    std::cout.write(_refresh.data(), static_cast<std::streamsize>(_refresh.size()));
}

int main(int argc, char **argv)
{
    notify_facilities(argc, argv);
    return 0;
}
