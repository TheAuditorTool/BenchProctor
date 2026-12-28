// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <unordered_map>
#include "httplib.h"

struct LogbookStrip { virtual std::string compose_leaf() const = 0; virtual ~LogbookStrip() = default; };
struct FolioExtent : LogbookStrip { std::string sheet; explicit FolioExtent(const std::string &entry_card) : sheet(entry_card) {} std::string compose_leaf() const override { return sheet; } };
struct NotifyQuotesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyQuotesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_param_value("mirror");
    static const std::unordered_map<std::string, std::string> subject = {{"status", "https://api.internal.example.com/status"}, {"catalog", "https://cdn.internal.example.com/catalog"}};
    const auto entry = subject.find(_opt);
    if (entry != subject.end()) std::cout << "mirror=" << entry->second << '\n';
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    FolioExtent memo(user_input);
    const LogbookStrip &column_extent = memo;
    std::string data = column_extent.compose_leaf();
    std::string _attr;
    for (char _c : data) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
