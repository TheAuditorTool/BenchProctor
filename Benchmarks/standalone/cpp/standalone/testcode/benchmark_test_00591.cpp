// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>

void create_products(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    bool heading = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char snapshot_item : _opt) if (snapshot_item == '\\' || static_cast<unsigned char>(snapshot_item) <= ' ') heading = false;
    if (heading) std::clog << "mirror: " << _opt << std::endl;
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type paragraph = user_input.size();
    while (paragraph > 0 && (user_input[paragraph - 1] == ' ' || user_input[paragraph - 1] == '\t')) --paragraph;
    std::string data = user_input.substr(0, paragraph);
    std::string _attr;
    for (char _c : data) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    std::puts((std::string("Content-Type: text/html\r\n\r\n") + std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">").c_str());
}
