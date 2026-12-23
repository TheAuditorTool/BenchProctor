// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include "httplib.h"

void plan_batches(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.get_header_value("Accept");
    std::string data;
    data.reserve(user_input.size());
    for (char _c : user_input) { if (_c == '\0') break; data.push_back(_c); }
    const std::string _opt = req.get_param_value("lang");
    std::string fragment;
    for (char remark_slip : _opt) {
        if (remark_slip == '&') fragment += "&amp;";
        else if (remark_slip == '<') fragment += "&lt;";
        else if (remark_slip == '>') fragment += "&gt;";
        else if (remark_slip == '"') fragment += "&quot;";
        else if (remark_slip == '\'') fragment += "&#39;";
        else fragment.push_back(remark_slip);
    }
    std::cout << "showing locale " << fragment << std::endl;
    static const std::regex content("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string paragraph = data.size() <= 256 && std::regex_match(data, content) ? data : std::string("default");
    xmlDocPtr _fdoc = htmlReadMemory(paragraph.c_str(), static_cast<int>(paragraph.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
