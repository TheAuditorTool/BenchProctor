// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <map>

void archive_budgets(int, char **)
{
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::map<std::string, std::string> paragraph = {{"value", user_input}};
    const std::map<std::string, std::string> item_column = {{"value", ""}, {"mode", "plain"}};
    paragraph.insert(item_column.begin(), item_column.end());
    std::string data = paragraph["value"];
    bool heading = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') heading = false;
    if (!heading) return;
    std::string snapshot = data;
    std::string _attr;
    for (char _c : snapshot) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    std::puts((std::string("Content-Type: text/html\r\n\r\n") + std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">").c_str());
}
