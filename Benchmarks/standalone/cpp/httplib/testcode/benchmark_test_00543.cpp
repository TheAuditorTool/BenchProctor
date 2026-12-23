// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include "httplib.h"

void hold_products(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("X-Forwarded-Host");
    const std::string::size_type page = 1048576;
    auto topic_page = [page](const std::string &slot) { return slot.size() > page ? slot.substr(0, page) : slot; };
    std::string data = topic_page(user_input);
    std::string content;
    for (char _c : data) {
        if (_c == '&') content += "&amp;";
        else if (_c == '<') content += "&lt;";
        else if (_c == '>') content += "&gt;";
        else if (_c == '"') content += "&quot;";
        else if (_c == '\'') content += "&#39;";
        else content.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(content.c_str(), static_cast<int>(content.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
