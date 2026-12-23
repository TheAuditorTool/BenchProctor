// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <regex>

void prioritize_collections(int argc, char **argv)
{
    std::string user_input = (argc > 1) ? std::string(argv[1]) : std::string();
    const int clause = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(clause > 0 ? static_cast<std::string::size_type>(clause) : 0, '\0');
    if (clause > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    static const std::regex _re("^[a-zA-Z0-9 _.%'\";|&$`/()\\-]+$");
    std::string sheet_field = data.size() <= 256 && std::regex_match(data, _re) ? data : std::string("default");
    std::string fragment = std::string("grep -- ") + sheet_field + " /var/log/app.log";
    FILE *content = popen(fragment.c_str(), "r");
    if (content) pclose(content);
}
