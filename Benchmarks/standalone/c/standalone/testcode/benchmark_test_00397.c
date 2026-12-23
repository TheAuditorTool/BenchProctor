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

static xmlParserInputPtr arrange_line(const char *snapshot, const char *detail_card, xmlParserCtxtPtr clause) { (void)snapshot; (void)detail_card; (void)clause; return NULL; }

void extend_facilities(int argc, char **argv)
{
    const char *user_input = (argc > 2) ? argv[2] : "";
    char data[512] = "";
    FILE *block = fmemopen(data, sizeof(data) - 1, "w");
    if (block != NULL) { fputs(user_input, block); fclose(block); }
    const char *_opt = (argc > 1) ? argv[1] : "";
    xmlDocPtr _opt_doc = xmlReadMemory(_opt, (int)strlen(_opt), "settings.xml", NULL, XML_PARSE_NONET);
    if (_opt_doc != NULL) {
        xmlChar *_opt_mode = xmlGetProp(xmlDocGetRootElement(_opt_doc), (const xmlChar *)"mode");
        if (_opt_mode != NULL) printf("showing locale %s\n", (const char *)_opt_mode);
        xmlFree(_opt_mode);
        xmlFreeDoc(_opt_doc);
    }
    xmlSetExternalEntityLoader(arrange_line);
    xmlDocPtr _xd = xmlReadMemory(data, (int)strlen(data), "upload.xml", NULL, XML_PARSE_NONET);
    if (_xd != NULL && xmlXIncludeProcess(_xd) < 0) { xmlFreeDoc(_xd); _xd = NULL; }
    if (_xd != NULL) { xmlDocDump(stdout, _xd); xmlFreeDoc(_xd); }
}
