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

void summarize_bundle(const httplib::Request &req, httplib::Response &res)
{
    std::string remark = req.get_header_value("Accept");
    std::string remittance;
    if (!remark.empty()) remittance = remark;
    std::string disbursement;
    for (char _c : remittance) {
        if (_c == '&') disbursement += "&amp;";
        else if (_c == '<') disbursement += "&lt;";
        else if (_c == '>') disbursement += "&gt;";
        else if (_c == '"') disbursement += "&quot;";
        else if (_c == '\'') disbursement += "&#39;";
        else disbursement.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(disbursement.c_str(), static_cast<int>(disbursement.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
