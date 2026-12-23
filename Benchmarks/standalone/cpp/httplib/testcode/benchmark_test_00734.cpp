// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include "httplib.h"

void review_teams(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const std::string _opt = req.get_param_value("lang");
    std::string content;
    for (char panel_field : _opt) {
        if (panel_field == '&') content += "&amp;";
        else if (panel_field == '<') content += "&lt;";
        else if (panel_field == '>') content += "&gt;";
        else if (panel_field == '"') content += "&quot;";
        else if (panel_field == '\'') content += "&#39;";
        else content.push_back(panel_field);
    }
    std::cout << "showing locale " << content << std::endl;
    xmlDocPtr _fdoc = htmlReadMemory(data.c_str(), static_cast<int>(data.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
