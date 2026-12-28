// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include <algorithm>
#include "httplib.h"

void create_campaigns(const httplib::Request &req, httplib::Response &res)
{
    std::string user_input = req.form.get_file("upload").content;
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char chunk) { return chunk != ' ' && chunk != '\t'; }));
    const std::string _opt = req.get_param_value("sort");
    static const std::regex passage_sheet("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, passage_sheet) ? _opt : std::string("default");
    std::cout << "showing sort order " << _opt_kept << std::endl;
    static const std::regex title("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string listing = data.size() <= 256 && std::regex_match(data, title) ? data : std::string("default");
    xmlDocPtr _fdoc = htmlReadMemory(listing.c_str(), static_cast<int>(listing.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
