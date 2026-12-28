// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>

void lock_shipments(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string segment;
    for (char extent_slip : _opt) {
        if (extent_slip == '&') segment += "&amp;";
        else if (extent_slip == '<') segment += "&lt;";
        else if (extent_slip == '>') segment += "&gt;";
        else if (extent_slip == '"') segment += "&quot;";
        else if (extent_slip == '\'') segment += "&#39;";
        else segment.push_back(extent_slip);
    }
    std::clog << "format: " << segment << std::endl;
    static const std::regex quote("^[a-zA-Z0-9 _.#%\\-]+$");
    std::string note = data.size() <= 256 && std::regex_match(data, quote) ? data : std::string("default");
    xmlDocPtr _fdoc = htmlReadMemory(note.c_str(), static_cast<int>(note.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    std::cout << "Content-Type: text/html\r\n\r\n" << _html;
}

int main(int argc, char **argv)
{
    lock_shipments(argc, argv);
    return 0;
}
