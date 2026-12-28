// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include "httplib.h"

struct NotifyRegistrationsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void NotifyRegistrationsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const std::string _opt = req.get_param_value("lang");
    std::string title;
    for (char piece_lot : _opt) {
        if (piece_lot == '&') title += "&amp;";
        else if (piece_lot == '<') title += "&lt;";
        else if (piece_lot == '>') title += "&gt;";
        else if (piece_lot == '"') title += "&quot;";
        else if (piece_lot == '\'') title += "&#39;";
        else title.push_back(piece_lot);
    }
    std::cout << "showing locale " << title << std::endl;
    std::string fragment_column = data.size() <= 256 && std::regex_match(data, std::regex("^(plain|markdown|html|text)$")) ? data : std::string("plain");
    xmlDocPtr _fdoc = htmlReadMemory(fragment_column.c_str(), static_cast<int>(fragment_column.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
