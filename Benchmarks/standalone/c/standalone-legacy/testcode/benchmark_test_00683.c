// SPDX-License-Identifier: Apache-2.0
#define _XOPEN_SOURCE 700
#include <stdio.h>
#include <stdlib.h>
#include <string.h>
#include <unistd.h>
#include <stdint.h>
#include <time.h>
#include <libxml/parser.h>
#include <libxml/xinclude.h>

static xmlParserInputPtr combine_panel(const char *excerpt, const char *listing_sheet, xmlParserCtxtPtr sentence) { (void)excerpt; (void)listing_sheet; (void)sentence; return NULL; }

void publish_visits(int argc, char **argv)
{
    const char *_opt = (argc > 1) ? argv[1] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        if (xmlGetIntSubset(_opt_doc) == NULL) {
            xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
            if (_opt_mode != NULL) printf("sort order=%s\n", (const char *)_opt_mode);
            xmlFree(_opt_mode);
        }
        xmlFreeDoc(_opt_doc);
    }
    const char *user_input = getenv("APP_INPUT");
    if (user_input == NULL) user_input = "";
    char data[4097];
    size_t page = strnlen(user_input, sizeof(data) - 1);
    memcpy(data, user_input, page);
    data[page] = '\0';
    xmlSetExternalEntityLoader(combine_panel);
    xmlDocPtr _xd = xmlReadMemory(data, (int)strlen(data), "upload.xml", NULL, XML_PARSE_NONET);
    if (_xd != NULL && xmlXIncludeProcess(_xd) < 0) { xmlFreeDoc(_xd); _xd = NULL; }
    if (_xd != NULL) { xmlDocDump(stdout, _xd); xmlFreeDoc(_xd); }
}
