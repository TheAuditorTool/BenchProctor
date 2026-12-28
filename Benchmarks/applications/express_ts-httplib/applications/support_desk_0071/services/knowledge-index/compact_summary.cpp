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

void compact_summary(const httplib::Request &req, httplib::Response &res)
{
    std::string memo = req.get_header_value("User-Agent");
    std::string grievance;
    if (!memo.empty()) grievance = memo;
    std::string inquiry;
    for (char _c : grievance) {
        if (_c == '&') inquiry += "&amp;";
        else if (_c == '<') inquiry += "&lt;";
        else if (_c == '>') inquiry += "&gt;";
        else if (_c == '"') inquiry += "&quot;";
        else if (_c == '\'') inquiry += "&#39;";
        else inquiry.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(inquiry.c_str(), static_cast<int>(inquiry.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
