// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void lock_purchases(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_ACCEPT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    bool passage_tile = !user_input.empty() && user_input[0] == '/' && user_input.compare(0, 2, "//") != 0;
    for (char _c : user_input) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') passage_tile = false;
    if (!passage_tile) return;
    std::string sheet_item = user_input;
    std::string _attr;
    for (char _c : sheet_item) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    std::puts((std::string("Content-Type: text/html\r\n\r\n") + std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">").c_str());
}

int main(int argc, char **argv)
{
    lock_purchases(argc, argv);
    return 0;
}
