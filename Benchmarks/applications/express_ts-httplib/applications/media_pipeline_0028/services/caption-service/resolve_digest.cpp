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

void resolve_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string citation = req.matches[1].str();
    std::string rendition = citation;
    rendition.erase(rendition.begin(), std::find_if(rendition.begin(), rendition.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string montage;
    for (char _c : rendition) {
        if (_c == '&') montage += "&amp;";
        else if (_c == '<') montage += "&lt;";
        else if (_c == '>') montage += "&gt;";
        else if (_c == '"') montage += "&quot;";
        else if (_c == '\'') montage += "&#39;";
        else montage.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(montage.c_str(), static_cast<int>(montage.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
