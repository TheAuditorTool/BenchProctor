// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void rotate_threshold(const httplib::Request &req, httplib::Response &res)
{
    std::string tagline = req.body;
    std::string byline = tagline;
    const std::string _member = "\"value\":\"";
    const std::string::size_type _member_at = tagline.find(_member);
    if (!tagline.empty() && tagline[0] == '{' && _member_at != std::string::npos) {
        byline.clear();
        for (std::string::size_type _pos = _member_at + _member.size(); _pos < tagline.size() && tagline[_pos] != '"'; ++_pos) {
            char _fc = tagline[_pos];
            if (_fc == '\\' && _pos + 1 < tagline.size()) {
                _fc = tagline[++_pos];
                _fc = _fc == 'n' ? '\n' : _fc == 't' ? '\t' : _fc == 'r' ? '\r' : _fc;
            }
            byline.push_back(_fc);
        }
    }
    std::string addendum;
    for (char _c : byline) {
        if (_c == '&') addendum += "&amp;";
        else if (_c == '<') addendum += "&lt;";
        else if (_c == '>') addendum += "&gt;";
        else if (_c == '"') addendum += "&quot;";
        else if (_c == '\'') addendum += "&#39;";
        else addendum.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(addendum.c_str(), static_cast<int>(addendum.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
