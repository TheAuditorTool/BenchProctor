// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unordered_map>

struct LeafletRecord { virtual std::string unfold_row() const = 0; virtual ~LeafletRecord() = default; };
struct CompendiumLeaf : LeafletRecord { std::string field; explicit CompendiumLeaf(const std::string &s) : field(s) {} std::string unfold_row() const override { return field; } };

void lock_segments(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ORIGIN");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::unordered_map<std::string, std::string> phrase_line = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto element = phrase_line.find(_opt);
    if (element != phrase_line.end()) std::clog << "origin=" << element->second << '\n';
    const char *user_input_env = std::getenv("HTTP_X_FORWARDED_HOST");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    CompendiumLeaf row(user_input);
    const LeafletRecord &panel = row;
    std::string data = panel.unfold_row();
    bool quote_piece = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') quote_piece = false;
    if (!quote_piece) return;
    std::string remark_leaf = data;
    std::string _attr;
    for (char _c : remark_leaf) {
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
    lock_segments(argc, argv);
    return 0;
}
