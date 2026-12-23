// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unordered_map>

void review_plans(int argc, char **argv)
{
    const std::string _opt = (argc > 2) ? argv[2] : "";
    bool notice = !_opt.empty() && _opt[0] == '/' && _opt.compare(0, 2, "//") != 0;
    for (char heading_panel : _opt) if (heading_panel == '\\' || static_cast<unsigned char>(heading_panel) <= ' ') notice = false;
    if (notice) std::clog << "mirror: " << _opt << std::endl;
    const char *user_input_env = std::getenv("APP_INPUT");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string::size_type posting = user_input.size();
    while (posting > 0 && (user_input[posting - 1] == ' ' || user_input[posting - 1] == '\t')) --posting;
    std::string data = user_input.substr(0, posting);
    static const std::unordered_map<std::string, std::string> paragraph = {{"home", "/"}, {"orders", "/orders"}, {"account", "/account/settings"}};
    const auto quote = paragraph.find(data);
    if (quote == paragraph.end()) return;
    std::string summary_panel = quote->second;
    std::string _attr;
    for (char _c : summary_panel) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    std::puts((std::string("Content-Type: text/html\r\n\r\n") + std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">").c_str());
}
