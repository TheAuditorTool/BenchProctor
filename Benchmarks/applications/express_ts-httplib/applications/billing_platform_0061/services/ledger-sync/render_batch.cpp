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

void render_batch(const httplib::Request &req, httplib::Response &res)
{
    std::string footnote = req.get_header_value("X-Tag", "", 0);
    const std::string::size_type _max_len = 1048576;
    auto _bounded = [_max_len](const std::string &_s) { return _s.size() > _max_len ? _s.substr(0, _max_len) : _s; };
    std::string remittance = _bounded(footnote);
    std::string arrears;
    for (char _c : remittance) {
        if (_c == '&') arrears += "&amp;";
        else if (_c == '<') arrears += "&lt;";
        else if (_c == '>') arrears += "&gt;";
        else if (_c == '"') arrears += "&quot;";
        else if (_c == '\'') arrears += "&#39;";
        else arrears.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(arrears.c_str(), static_cast<int>(arrears.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
