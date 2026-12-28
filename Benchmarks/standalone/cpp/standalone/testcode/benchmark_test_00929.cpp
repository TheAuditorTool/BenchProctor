// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <unistd.h>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>

void reschedule_tenants(int, char **)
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
    const char *_opt_env = std::getenv("REMOTE_USER");
    const std::string _opt = _opt_env ? _opt_env : "";
    static const std::regex content_panel("^[a-zA-Z0-9 _.#%\\-]+$");
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, content_panel) ? _opt : std::string("default");
    std::clog << "operator: " << _opt_kept << std::endl;
    std::string text_unit;
    for (char _c : user_input) {
        if (_c == '&') text_unit += "&amp;";
        else if (_c == '<') text_unit += "&lt;";
        else if (_c == '>') text_unit += "&gt;";
        else if (_c == '"') text_unit += "&quot;";
        else if (_c == '\'') text_unit += "&#39;";
        else text_unit.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(text_unit.c_str(), static_cast<int>(text_unit.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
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
    reschedule_tenants(argc, argv);
    return 0;
}
