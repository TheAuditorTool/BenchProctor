// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>

void confirm_subscriptions(int, char **)
{
    const char *user_input_env = std::getenv("HTTP_AUTHORIZATION");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    std::string data;
    if (!user_input.empty()) data = user_input;
    const char *_opt_env = std::getenv("CONTENT_TYPE");
    const std::string _opt = _opt_env ? _opt_env : "";
    std::string segment;
    for (char listing_part : _opt) {
        if (listing_part == '&') segment += "&amp;";
        else if (listing_part == '<') segment += "&lt;";
        else if (listing_part == '>') segment += "&gt;";
        else if (listing_part == '"') segment += "&quot;";
        else if (listing_part == '\'') segment += "&#39;";
        else segment.push_back(listing_part);
    }
    std::clog << "format: " << segment << std::endl;
    xmlDocPtr _fdoc = htmlReadMemory(data.c_str(), static_cast<int>(data.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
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
    confirm_subscriptions(argc, argv);
    return 0;
}
