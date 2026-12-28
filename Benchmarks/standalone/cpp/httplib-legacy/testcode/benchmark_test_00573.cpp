// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

struct JournalEntry { std::string column; };

void estimate_tasks(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.body;
    JournalEntry listing_slip{user_input};
    std::string data = listing_slip.column;
    const std::string _opt = req.get_param_value("callback");
    static const std::regex listing_piece("^(https://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:443)?|http://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com)(:80)?)(/[!-Z^-~]*)?$");
    if (_opt.size() <= 2048 && std::regex_match(_opt, listing_piece)) std::cout << "callback: " << _opt << std::endl;
    bool passage_panel = !data.empty() && data[0] == '/' && data.compare(0, 2, "//") != 0;
    for (char _c : data) if (_c == '\\' || static_cast<unsigned char>(_c) <= ' ') passage_panel = false;
    if (!passage_panel) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string panel_sheet = data;
    std::string _attr;
    for (char _c : panel_sheet) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
