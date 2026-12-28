// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <cstdlib>

void transfer_surveys(int, char **)
{
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const int sheet_block = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(sheet_block > 0 ? static_cast<std::string::size_type>(sheet_block) : 0, '\0');
    if (sheet_block > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string excerpt_entry;
    for (char _c : data) {
        if (_c == '&') excerpt_entry += "&amp;";
        else if (_c == '<') excerpt_entry += "&lt;";
        else if (_c == '>') excerpt_entry += "&gt;";
        else if (_c == '"') excerpt_entry += "&quot;";
        else if (_c == '\'') excerpt_entry += "&#39;";
        else excerpt_entry.push_back(_c);
    }
    std::string _html = std::string("<div class=\"comment\" data-author=\"") + excerpt_entry + "\">" + excerpt_entry + "</div>";
    std::fputs("Content-Type: text/html\r\n\r\n", stdout);
    std::fwrite(_html.data(), 1, _html.size(), stdout);
}

int main(int argc, char **argv)
{
    transfer_surveys(argc, argv);
    return 0;
}
