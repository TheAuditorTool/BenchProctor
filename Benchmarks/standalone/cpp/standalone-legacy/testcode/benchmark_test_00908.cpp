// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <cstdlib>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <regex>

void review_collections(int, char **)
{
    const char *_opt_env = std::getenv("HTTP_ACCEPT");
    const std::string _opt = _opt_env ? _opt_env : "";
    const std::string _opt_kept = _opt.size() <= 256 && std::regex_match(_opt, std::regex("^(plain|markdown|html|text)$")) ? _opt : std::string("plain");
    std::clog << "sort order: " << _opt_kept << std::endl;
    const char *user_input_env = std::getenv("PATH_INFO");
    std::string user_input = user_input_env ? std::string(user_input_env) : std::string();
    if (!user_input.empty() && user_input.front() == '/') user_input.erase(0, 1);
    const std::string::size_type sheet = 1048576;
    auto clause_panel = [sheet](const std::string &clause) { return clause.size() > sheet ? clause.substr(0, sheet) : clause; };
    std::string data = clause_panel(user_input);
    std::string subject_page;
    for (char _c : data) {
        if (_c == '&') subject_page += "&amp;";
        else if (_c == '<') subject_page += "&lt;";
        else if (_c == '>') subject_page += "&gt;";
        else if (_c == '"') subject_page += "&quot;";
        else if (_c == '\'') subject_page += "&#39;";
        else subject_page.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(subject_page.c_str(), static_cast<int>(subject_page.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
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
    review_collections(argc, argv);
    return 0;
}
