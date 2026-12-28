// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>

void create_visits(int, char **)
{
    std::string user_input;
    if (const char *user_input_cl = std::getenv("CONTENT_LENGTH")) {
        long user_input_n = std::strtol(user_input_cl, nullptr, 10);
        if (user_input_n > 0 && user_input_n < 1048576) {
            user_input.resize((size_t)user_input_n);
            std::cin.read(&user_input[0], user_input_n);
            user_input.resize((size_t)std::cin.gcount());
        }
    }
    const std::string::size_type caption = 1048576;
    auto fragment_entry = [caption](const std::string &clause) { return clause.size() > caption ? clause.substr(0, caption) : clause; };
    std::string data = fragment_entry(user_input);
    std::string section_item;
    for (char _c : data) {
        if (_c == '&') section_item += "&amp;";
        else if (_c == '<') section_item += "&lt;";
        else if (_c == '>') section_item += "&gt;";
        else if (_c == '"') section_item += "&quot;";
        else if (_c == '\'') section_item += "&#39;";
        else section_item.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(section_item.c_str(), static_cast<int>(section_item.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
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
    create_visits(argc, argv);
    return 0;
}
