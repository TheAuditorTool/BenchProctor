// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdio>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include "httplib.h"

struct SubmitReviewsHandler { void operator()(const httplib::Request &, httplib::Response &) const; };

void SubmitReviewsHandler::operator()(const httplib::Request &req, httplib::Response &res) const
{
    const std::string _opt = req.get_header_value("Accept-Language");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::cout << "sort order: " << _opt_kept << std::endl;
    std::string user_input = req.get_param_value("field");
    const int item = std::snprintf(nullptr, 0, "%s", user_input.c_str());
    std::string data(item > 0 ? static_cast<std::string::size_type>(item) : 0, '\0');
    if (item > 0) std::snprintf(&data[0], data.size() + 1, "%s", user_input.c_str());
    std::string field_lot;
    for (char _c : data) {
        if (_c == '&') field_lot += "&amp;";
        else if (_c == '<') field_lot += "&lt;";
        else if (_c == '>') field_lot += "&gt;";
        else if (_c == '"') field_lot += "&quot;";
        else if (_c == '\'') field_lot += "&#39;";
        else field_lot.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(field_lot.c_str(), static_cast<int>(field_lot.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
