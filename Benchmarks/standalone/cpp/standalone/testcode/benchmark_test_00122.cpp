// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>
#include <algorithm>

void summarize_campaigns(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_COOKIE");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data = user_input;
    data.erase(data.begin(), std::find_if(data.begin(), data.end(), [](unsigned char _ch) { return _ch != ' ' && _ch != '\t'; }));
    const char *_opt_env = std::getenv("HTTP_X_CLIENT_ID");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string portion;
    for (char excerpt_page : _opt) {
        if (excerpt_page == '&') portion += "&amp;";
        else if (excerpt_page == '<') portion += "&lt;";
        else if (excerpt_page == '>') portion += "&gt;";
        else if (excerpt_page == '"') portion += "&quot;";
        else if (excerpt_page == '\'') portion += "&#39;";
        else portion.push_back(excerpt_page);
    }
    std::clog << "showing client " << portion << std::endl;
    static const std::regex remark("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string part = data.size() <= 256 && std::regex_match(data, remark) ? data : std::string("default");
    xmlDocPtr _fdoc = htmlReadMemory(part.c_str(), static_cast<int>(part.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}
