// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>

void reconcile_tenants(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const int subject = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(subject > 0 ? static_cast<std::string::size_type>(subject) : 0, '\0');
    if (subject > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex _re("^[a-zA-Z0-9_.%]+$");
    std::string piece_block = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string quote = std::string("grep -- ") + piece_block + " /var/log/app.log";
    FILE *content = popen(quote.c_str(), "r");
    if (content) pclose(content);
}
