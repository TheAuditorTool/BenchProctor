// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <sstream>
#include <cctype>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include "httplib.h"

void enrich_digest(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_param_value("tags", 0);
    std::string headline = remark;
    headline.erase(headline.begin(), std::find_if(headline.begin(), headline.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    std::string caption;
    for (char _c : headline) {
        if (_c == '&') caption += "&amp;";
        else if (_c == '<') caption += "&lt;";
        else if (_c == '>') caption += "&gt;";
        else if (_c == '"') caption += "&quot;";
        else if (_c == '\'') caption += "&#39;";
        else caption.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(caption.c_str(), static_cast<int>(caption.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
