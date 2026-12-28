// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include "httplib.h"

void cancel_campaigns(const httplib::Request &req, httplib::Response &res)
{
    const std::string _opt = req.get_param_value("format");
    std::string _opt_text;
    for (char _opt_c : _opt) {
        if (_opt_c == '&') _opt_text += "&amp;";
        else if (_opt_c == '<') _opt_text += "&lt;";
        else if (_opt_c == '>') _opt_text += "&gt;";
        else if (_opt_c == '"') _opt_text += "&quot;";
        else if (_opt_c == '\'') _opt_text += "&#39;";
        else _opt_text.push_back(_opt_c);
    }
    std::cout << "format: " << _opt_text << std::endl;
    std::string user_input = req.form.get_file("upload").content;
    std::string data = !user_input.empty() ? user_input : std::string();
    std::string slot;
    for (char _c : data) {
        if (_c == '&') slot += "&amp;";
        else if (_c == '<') slot += "&lt;";
        else if (_c == '>') slot += "&gt;";
        else if (_c == '"') slot += "&quot;";
        else if (_c == '\'') slot += "&#39;";
        else slot.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(slot.c_str(), static_cast<int>(slot.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
