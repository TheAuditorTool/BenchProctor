// SPDX-License-Identifier: Apache-2.0
#include <iostream>
#include <string>
#include <libxml/HTMLparser.h>
#include <libxml/HTMLtree.h>
#include <sstream>
#include <algorithm>
#include <vector>
#include <pwd.h>
#include <sqlite3.h>
#include "httplib.h"

void format_header(const httplib::Request &, httplib::Response &res)
{
    std::string tagline;
    sqlite3 *tagline_db = nullptr;
    if (sqlite3_open("/var/app/app.db", &tagline_db) == SQLITE_OK) {
        sqlite3_stmt *tagline_st = nullptr;
        if (sqlite3_prepare_v2(tagline_db, "SELECT text FROM comments LIMIT 1", -1, &tagline_st, nullptr) == SQLITE_OK && sqlite3_step(tagline_st) == SQLITE_ROW) {
            const unsigned char *tagline_col = sqlite3_column_text(tagline_st, 0);
            if (tagline_col) tagline = reinterpret_cast<const char *>(tagline_col);
        }
        sqlite3_finalize(tagline_st);
    }
    sqlite3_close(tagline_db);
    std::string addendum = !tagline.empty() ? tagline : std::string();
    std::string dossier;
    for (char _c : addendum) {
        if (_c == '&') dossier += "&amp;";
        else if (_c == '<') dossier += "&lt;";
        else if (_c == '>') dossier += "&gt;";
        else if (_c == '"') dossier += "&quot;";
        else if (_c == '\'') dossier += "&#39;";
        else dossier.push_back(_c);
    }
    xmlDocPtr _fdoc = htmlReadMemory(dossier.c_str(), static_cast<int>(dossier.size()), "bio.html", "UTF-8", HTML_PARSE_NOERROR | HTML_PARSE_NOWARNING | HTML_PARSE_NONET);
    xmlBufferPtr _fbuf = xmlBufferCreate();
    xmlNodePtr _froot = _fdoc ? xmlDocGetRootElement(_fdoc) : nullptr;
    if (_froot) htmlNodeDump(_fbuf, _fdoc, _froot);
    std::string _markup(reinterpret_cast<const char *>(xmlBufferContent(_fbuf)), static_cast<size_t>(xmlBufferLength(_fbuf)));
    xmlBufferFree(_fbuf);
    if (_fdoc) xmlFreeDoc(_fdoc);
    std::string _html = std::string("<section class=\"bio\">") + _markup + "</section>";
    res.set_content(_html, "text/html");
}
