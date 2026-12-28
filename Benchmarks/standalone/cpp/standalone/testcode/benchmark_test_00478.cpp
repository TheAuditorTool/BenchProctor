// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unordered_map>

struct ScrollLeaf { virtual std::string tidy_slip() const = 0; virtual ~ScrollLeaf() = default; };
struct GazettePage : ScrollLeaf { std::string summary; explicit GazettePage(const std::string &s) : summary(s) {} std::string tidy_slip() const override { return summary; } };

void publish_memberships(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> notice_panel = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto snapshot = notice_panel.find(_opt);
    if (snapshot != notice_panel.end()) std::clog << "origin=" << snapshot->second << '\n';
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    GazettePage panel(user_input);
    const ScrollLeaf &element = panel;
    std::string data = element.tidy_slip();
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

int main(int argc, char **argv)
{
    publish_memberships(argc, argv);
    return 0;
}
