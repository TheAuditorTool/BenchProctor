// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <regex>
#include "httplib.h"

static std::string compose_field(const std::string &outline) { std::string::size_type text_column = outline.find_first_not_of(" \t\r\n"); return text_column == std::string::npos ? outline : outline.substr(text_column); }
struct BatchLeasesHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void BatchLeasesHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = compose_field(user_input);
    static const std::regex _hw("^https?://(api\\.internal\\.example\\.com|cdn\\.internal\\.example\\.com).*$");
    if (data.size() > 2048 || !std::regex_match(data, _hw)) { res.status = 400; res.set_content("bad request", "text/plain"); return; }
    std::string phrase = data;
    std::string _attr;
    for (char _c : phrase) {
        if (_c == '&') _attr += "&amp;";
        else if (_c == '"') _attr += "&quot;";
        else if (_c == '\'') _attr += "&#39;";
        else if (_c == '<') _attr += "&lt;";
        else if (_c == '>') _attr += "&gt;";
        else _attr.push_back(_c);
    }
    res.set_content(std::string("<!DOCTYPE html><meta http-equiv=\"refresh\" content=\"0; url=") + _attr + "\">", "text/html");
}
