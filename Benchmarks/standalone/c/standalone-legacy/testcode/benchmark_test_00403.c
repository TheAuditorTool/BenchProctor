// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>

static const char *collect_item(const char *section_line) { while (*section_line == ' ') section_line++; return section_line; }

void reopen_rosters(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        if (xmlGetIntSubset(_opt_doc) == NULL) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
            if (_opt_mode != NULL) printf("locale: %s\n", (const char *)_opt_mode);
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    const char *(*sentence_strip)(const char *) = collect_item;
    const char *data = sentence_strip(user_input);
    xmlParserCtxtPtr _pctx = xmlNewParserCtxt();
    if (_pctx == NULL) return;
    xmlDocPtr _doc = xmlCtxtReadMemory(_pctx, data, (int)strlen(data), "noname.xml", NULL, XML_PARSE_NONET);
    if (_doc != NULL && xmlGetIntSubset(_doc) != NULL) { xmlFreeDoc(_doc); _doc = NULL; }
    if (_doc) xmlFreeDoc(_doc);
    xmlFreeParserCtxt(_pctx);
}

int main(int argc, char **argv)
{
    reopen_rosters(argc, argv);
    return 0;
}
